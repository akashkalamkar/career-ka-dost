// Runs scripts/staff-portal-google-apps-script.gs against an in-memory fake of Google's services,
// and serves it over http://localhost:8787 so the website can talk to it. Test use only.
const fs = require('fs')
const vm = require('vm')
const http = require('http')
const crypto = require('crypto')

const SRC = process.argv[2]
const PORT = Number(process.argv[3] || 8787)
let code = fs.readFileSync(SRC, 'utf8')
if (process.env.TEST_PASSWORDS === '1') code = code.replace(/<<PASSWORD>>/g, 'Start1234')

// ---- fake Sheets ----
class Range {
  constructor(sheet, r, c, nr, nc) { Object.assign(this, { sheet, r, c, nr, nc }) }
  getValues() { const out = []; for (let i = 0; i < this.nr; i++) { const row = []; for (let j = 0; j < this.nc; j++) row.push(this.sheet.cell(this.r + i, this.c + j)); out.push(row) } return out }
  setValues(v) { for (let i = 0; i < this.nr; i++) for (let j = 0; j < this.nc; j++) this.sheet.put(this.r + i, this.c + j, v[i][j]); return this }
  getValue() { return this.sheet.cell(this.r, this.c) }
  setValue(v) { this.sheet.put(this.r, this.c, v); return this }
  setNumberFormat() { return this }
  setFontWeight() { return this }
  setBackground() { return this }
}
class Sheet {
  constructor(name) { this.name = name; this.rows = []; this.maxRows = 1000 }
  cell(r, c) { return (this.rows[r - 1] && this.rows[r - 1][c - 1] !== undefined) ? this.rows[r - 1][c - 1] : '' }
  put(r, c, v) { while (this.rows.length < r) this.rows.push([]); this.rows[r - 1][c - 1] = v }
  getLastRow() { return this.rows.length }
  getMaxRows() { return this.maxRows }
  getRange(r, c, nr = 1, nc = 1) { return new Range(this, r, c, nr, nc) }
  appendRow(vals) { this.rows.push(vals.slice()) }
  insertRowsAfter(after, n) { this.maxRows += n }
  deleteRows(start, n) {
    if (start <= 2 && start + n - 1 >= this.maxRows) throw new Error('You can\'t delete all the rows on the sheet.') // like Sheets: one row under the frozen heading must stay
    this.rows.splice(start - 1, n); this.maxRows -= n
  }
  deleteRow(r) { this.deleteRows(r, 1) }
  setFrozenRows() {}
  setConditionalFormatRules(r) { this.rules = r }
}
const sheets = {}
const ss = {
  getSheetByName: (n) => sheets[n] || null,
  insertSheet: (n) => { if (sheets[n]) throw new Error('A sheet with the name "' + n + '" already exists.'); return (sheets[n] = new Sheet(n)) },
  getId: () => 'SHEET-ID',
  getName: () => 'CKD Staff Portal',
}

// ---- fake Drive (backups) and triggers ----
const drive = { folders: [] }
const iter = (list) => { let i = 0; return { hasNext: () => i < list.length, next: () => list[i++] } }
const makeFolder = (name, list = drive.folders) => {
  const folder = {
    name, files: [], folders: [],
    getName: () => folder.name,
    getFiles: () => iter(folder.files.filter((x) => !x.trashed)),
    getFoldersByName: (n) => iter(folder.folders.filter((x) => x.name === n)),
    createFolder: (n) => makeFolder(n, folder.folders),
    getFilesByName: (n) => iter(folder.files.filter((x) => x.name === n)),
    getUrl: () => 'https://drive.google.com/drive/folders/mock',
    createFile: (blob) => {
      const file = { id: 'up' + (folder.files.length + 1), name: blob.name, mime: blob.mime, size: blob.bytes.length, created: nowMs(), trashed: false, access: 'PRIVATE',
        getId() { return this.id }, getName() { return this.name }, getMimeType() { return this.mime }, isTrashed() { return this.trashed }, getDateCreated() { return new Date(this.created) },
        getSharingAccess() { return this.access }, setSharing(a) { this.access = a } }
      folder.files.push(file)
      return file
    },
  }
  list.push(folder)
  return folder
}
const triggers = []
const rule = { whenFormulaSatisfied(f) { this.f = f; return this }, setBackground(c) { this.bg = c; return this }, setFontColor(c) { this.color = c; return this }, setRanges() { return this }, build() { return { formula: this.f, background: this.bg, color: this.color } } }

// ---- fake clock (IST) ----
let fakeNow = null
class MockDate extends Date {
  constructor(...a) { if (a.length === 0 && fakeNow !== null) super(fakeNow); else super(...a) }
  static now() { return fakeNow !== null ? fakeNow : Date.now() }
}

const outbox = []
const nowMs = () => (fakeNow !== null ? fakeNow : Date.now())
const props = {}
const cacheStore = {}
const ctx = {
  console, Date: MockDate, JSON, Math, Number, String, Object, Array, Error, RegExp, Boolean,
  Logger: { log: (m) => console.log('[Logger]', m) },
  SpreadsheetApp: { getActiveSpreadsheet: () => ss, newConditionalFormatRule: () => Object.create(rule) },
  LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
  PropertiesService: { getScriptProperties: () => ({
    getProperty: (k) => (k in props ? props[k] : null),
    setProperty: (k, v) => { props[k] = v },
    deleteProperty: (k) => { delete props[k] },
    getProperties: () => ({ ...props }),
  }) },
  CacheService: { getScriptCache: () => ({
    get: (k) => (cacheStore[k] && cacheStore[k].exp > nowMs() ? cacheStore[k].v : null),
    put: (k, v, ttl) => { cacheStore[k] = { v, exp: ttl ? nowMs() + ttl * 1000 : Infinity } },
    remove: (k) => { delete cacheStore[k] },
  }) },
  MimeType: { PDF: 'application/pdf' },
  DriveApp: {
    Access: { ANYONE_WITH_LINK: 'ANYONE_WITH_LINK', PRIVATE: 'PRIVATE' },
    Permission: { VIEW: 'VIEW' },
    getFoldersByName: (n) => iter(drive.folders.filter((x) => x.name === n)),
    createFolder: (n) => makeFolder(n),
    getFileById: (id) => ({
      makeCopy: (name, folder) => {
        const file = { name, sheetsCopy: JSON.stringify(Object.fromEntries(Object.entries(sheets).map(([k, s]) => [k, s.rows]))), created: nowMs() + folder.files.length, trashed: false,
          getName() { return this.name }, getDateCreated() { return new Date(this.created) }, setTrashed(v) { this.trashed = v } }
        folder.files.push(file)
        return file
      },
    }),
  },
  ScriptApp: {
    WeekDay: { SUNDAY: 'SUNDAY', SATURDAY: 'SATURDAY' },
    getProjectTriggers: () => triggers.slice(),
    deleteTrigger: (t) => { triggers.splice(triggers.indexOf(t), 1) },
    newTrigger: (fn) => { const t = { fn, getHandlerFunction: () => fn }; const b = { timeBased: () => b, onWeekDay: (d) => { t.day = d; return b }, everyDays: (n) => { t.everyDays = n; return b }, onMonthDay: (d) => { t.monthDay = d; return b }, atHour: (h) => { t.hour = h; return b }, nearMinute: () => b, create: () => { triggers.push(t); return t } }; return b },
  },
  MailApp: { sendEmail: (to, subject, body) => { outbox.push({ to, subject, body }) } },
  ContentService: { MimeType: { JSON: 'json' }, createTextOutput: (t) => ({ text: t, setMimeType() { return this } }) },
  Utilities: {
    base64Decode: (b) => Array.from(Buffer.from(b, 'base64')).map((x) => (x > 127 ? x - 256 : x)),
    newBlob: (bytes, mime, name) => ({ bytes, mime, name }),
    DigestAlgorithm: { SHA_256: 'sha256' }, Charset: { UTF_8: 'utf8' },
    computeDigest: (alg, s) => Array.from(crypto.createHash('sha256').update(s, 'utf8').digest()).map((b) => (b > 127 ? b - 256 : b)),
    getUuid: () => crypto.randomUUID(),
    formatDate: (d, tz, fmt) => {
      const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).formatToParts(d).map((x) => [x.type, x.value]))
      return fmt.replace('yyyy', p.year).replace('MM', p.month).replace('dd', p.day).replace('HH', p.hour).replace('mm', p.minute).replace('ss', p.second)
    },
  },
}
vm.createContext(ctx)
vm.runInContext(code, ctx)

if (process.env.RUN_SETUP === '1') vm.runInContext('setupPortal()', ctx)
if (process.env.RUN_EXTRA) vm.runInContext(process.env.RUN_EXTRA, ctx)

http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Headers', '*')
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end() }
  // Test controls: /__time?ist=2026-10-19T10:09:59 sets the fake clock. /__time?ist=off uses the real clock.
  if (req.url.startsWith('/__time')) {
    const v = new URL(req.url, 'http://x').searchParams.get('ist')
    fakeNow = v && v !== 'off' ? new Date(v + '+05:30').getTime() : null
    res.writeHead(200); return res.end('clock ' + (fakeNow ? new Date(fakeNow).toISOString() : 'real'))
  }
  if (req.url.startsWith('/__eval')) { const code = new URL(req.url, 'http://x').searchParams.get('code'); let out; try { out = vm.runInContext(code, ctx) } catch (e) { out = 'ERROR: ' + e.message } res.writeHead(200, { 'Content-Type': 'application/json' }); return res.end(JSON.stringify(out === undefined ? null : out)) }
  // Test control: /__addfile?folder=CKD Daily Notices&name=x.pdf&mime=application/pdf&created=2026-11-01T10:20:00&locked=1
  // puts a file in a top-level Drive folder (made if missing); locked=1 makes its sharing impossible to change.
  if (req.url.startsWith('/__addfile')) {
    const q = new URL(req.url, 'http://x').searchParams
    const folder = drive.folders.find((x) => x.name === q.get('folder')) || makeFolder(q.get('folder'))
    const id = 'f' + (folder.files.length + 1) + '_' + Math.random().toString(36).slice(2, 8)
    const file = { id, name: q.get('name'), mime: q.get('mime') || 'application/pdf', created: new Date(q.get('created') + '+05:30').getTime(), trashed: q.get('trashed') === '1', access: 'PRIVATE', locked: q.get('locked') === '1',
      getId() { return this.id }, getName() { return this.name }, getMimeType() { return this.mime }, isTrashed() { return this.trashed }, getDateCreated() { return new Date(this.created) },
      getSharingAccess() { return this.access }, setSharing(a) { if (this.locked) throw new Error('not allowed'); this.access = a } }
    folder.files.push(file)
    res.writeHead(200, { 'Content-Type': 'application/json' }); return res.end(JSON.stringify({ id }))
  }
  if (req.url.startsWith('/__notice-access')) { const f = drive.folders.find((x) => x.name === 'CKD Daily Notices'); res.writeHead(200, { 'Content-Type': 'application/json' }); return res.end(JSON.stringify(f ? f.files.map((x) => [x.name, x.access]) : null)) }
  if (req.url.startsWith('/__drive')) { res.writeHead(200, { 'Content-Type': 'application/json' }); return res.end(JSON.stringify({ folders: drive.folders.map(function dump(x) { return { name: x.name, folders: x.folders.map(dump), files: x.files.map((y) => ({ name: y.name, trashed: y.trashed, tabs: y.sheetsCopy ? Object.keys(JSON.parse(y.sheetsCopy)) : [] })) } }), triggers: triggers.map((t) => ({ fn: t.fn, day: t.day, everyDays: t.everyDays, monthDay: t.monthDay, hour: t.hour })) })) }
  if (req.url.startsWith('/__mail')) { res.writeHead(200, { 'Content-Type': 'application/json' }); return res.end(JSON.stringify(outbox)) }
  if (req.url.startsWith('/__sheet')) {
    res.writeHead(200, { 'Content-Type': 'application/json' })
    return res.end(JSON.stringify(Object.fromEntries(Object.entries(sheets).map(([k, s]) => [k, s.rows.map((r) => r.map((c, i) => (k === 'Staff' && (i === 3 || i === 4) ? '…' : c)))]))))
  }
  let body = ''
  req.on('data', (c) => (body += c))
  req.on('end', () => {
    const out = req.method === 'POST' ? ctx.doPost({ postData: { contents: body } }) : ctx.doGet()
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(out.text)
  })
}).listen(PORT, () => console.log('mock portal on', PORT))
