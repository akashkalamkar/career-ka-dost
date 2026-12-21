// One-time fresh start (portal-v19): backup first, then old records and employee logins are cleared,
// bill numbers restart at CKD-0001, and a second run is refused.
const B = 'http://localhost:8787'
const post = async (body) => (await fetch(B, { method: 'POST', body: JSON.stringify(body) })).json()
const clock = (v) => fetch(B + '/__time?ist=' + v).then((r) => r.text())
const evalGs = (code) => fetch(B + '/__eval?code=' + encodeURIComponent(code)).then((r) => r.json())
let pass = 0, bad = 0
const t = (name, cond, extra) => { cond ? pass++ : bad++; console.log((cond ? 'PASS ' : 'FAIL ') + name + (cond ? '' : '  ' + JSON.stringify(extra))) }
const rows = (tab) => evalGs(`(function(){var s=SpreadsheetApp.getActiveSpreadsheet().getSheetByName('${tab}');return s?s.getLastRow():-1})()`)
const head = (tab) => evalGs(`(function(){var s=SpreadsheetApp.getActiveSpreadsheet().getSheetByName('${tab}');return s.getRange(1,1,1,3).getValues()[0].join('|')})()`)

async function loginAs(u, first, next) {
  let r = await post({ action: 'login', username: u, password: first })
  await post({ action: 'changePassword', token: r.token, current: first, next })
  return post({ action: 'login', username: u, password: next })
}

;(async () => {
  await clock('2026-12-18T10:00:00')
  const k = (await loginAs('kalpak1484', 'kalpak1484@123', 'KalpakNew2026')).token
  const o = (await loginAs('brxxckd1010', 'brxxckd1010@123', 'BharatNew2026')).token
  // old records in every tab
  await post({ action: 'checkin', token: k })
  await post({ action: 'submitReport', token: k, text: 'Old work report' })
  await post({ action: 'applyLeave', token: k, type: 'full', from: '2026-12-28', reason: 'Old leave' })
  await post({ action: 'addExpense', token: k, date: '2026-12-17', category: 'Food', description: 'Old lunch', amount: 80 })
  let r = await post({ action: 'createInvoice', token: o, studentName: 'Old Student', phone: '9999999999', items: [{ name: 'DMIT', price: 2000 }], paymentMode: 'Cash', paymentStatus: 'Paid' })
  t('an old bill exists (CKD-0001)', r.ok && /CKD-0001/.test(JSON.stringify(r)), r)
  await post({ action: 'createInvoice', token: o, studentName: 'Old Student 2', phone: '9999999998', items: [{ name: 'DMIT', price: 2000 }], paymentMode: 'Cash', paymentStatus: 'Paid' })
  await post({ action: 'addHoliday', token: o, date: '2026-12-25', name: 'Christmas' })
  const before = {}
  for (const tab of ['Attendance', 'DailyReports', 'Leaves', 'Expenses', 'Invoices', 'Staff']) before[tab] = await rows(tab)
  t('every tab has old rows before the clean-up', before.Attendance > 1 && before.DailyReports > 1 && before.Leaves > 1 && before.Expenses > 1 && before.Invoices > 2 && before.Staff > 2, before)
  const holidaysBefore = await rows('Holidays')

  const out = await evalGs('JSON.stringify(startFresh())')
  const res = JSON.parse(out)
  t('startFresh reports success', res.ok === true, out)
  const drive = await (await fetch(B + '/__drive')).json()
  const backupFolder = drive.folders.find((f) => f.name === 'Career Ka Dost - Staff Portal Backups')
  const copies = backupFolder ? backupFolder.folders.flatMap((m) => m.files) : []
  t('a full backup copy was saved to Drive first', copies.length === 1 && copies[0].name === res.backup, { copies, res })
  for (const tab of ['Attendance', 'DailyReports', 'Leaves', 'Expenses', 'Invoices']) t(`${tab}: only the heading row is left`, (await rows(tab)) === 1, await rows(tab))
  t('headings are kept (Invoices)', (await head('Invoices')).startsWith('Invoice No|Date|Time'), await head('Invoices'))
  t('Staff: only the owner is left', (await rows('Staff')) === 2 && /brxxckd1010/.test(await evalGs("SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Staff').getRange(2,1).getValue()")), await rows('Staff'))
  t('removed logins are listed in the result', res.removed.length === 4 && res.removed.some((x) => /kalpak1484/.test(x)), res.removed)
  t('Holidays are not touched', (await rows('Holidays')) === holidaysBefore, await rows('Holidays'))

  r = await post({ action: 'me', token: k })
  t('an old employee session is logged out', !r.ok, r)
  r = await post({ action: 'login', username: 'kalpak1484', password: 'KalpakNew2026' })
  t('an old employee can no longer log in', !r.ok, r)
  r = await post({ action: 'me', token: o })
  t('the owner stays logged in', r.ok, r)
  r = await post({ action: 'login', username: 'brxxckd1010', password: 'BharatNew2026' })
  t('the owner can still log in with his password', r.ok && r.user.role === 'owner', r)

  r = await post({ action: 'listInvoices', token: o })
  t('the bill list is empty', r.ok && JSON.stringify(r).indexOf('Old Student') === -1, r)
  r = await post({ action: 'createInvoice', token: o, studentName: 'New Student', phone: '9876543210', items: [{ name: 'DMIT', price: 2000 }], paymentMode: 'UPI', paymentStatus: 'Paid' })
  t('the first new bill is CKD-0001 again', r.ok && /CKD-0001/.test(JSON.stringify(r)), r)
  r = await post({ action: 'addStaff', token: o, name: 'New Person', username: 'newperson2027' })
  t('the owner can add a new employee', r.ok, r)
  r = await post({ action: 'login', username: 'newperson2027', password: 'newperson2027@123' })
  t('the new employee logs in with username@123', r.ok && r.user.mustChange === true, r)
  r = await post({ action: 'addStaff', token: o, name: 'Kalpak Again', username: 'kalpak1484' })
  t('an old username can be used again for a new employee', r.ok, r)

  const second = JSON.parse(await evalGs('JSON.stringify(startFresh())'))
  t('a second run is refused', second.ok === false && second.already, second)
  t('a second run clears nothing (new bill kept)', (await rows('Invoices')) === 2, await rows('Invoices'))
  t('a second run removes no one (3 logins kept)', (await rows('Staff')) === 4, await rows('Staff'))
  const drive2 = await (await fetch(B + '/__drive')).json()
  t('a second run makes no extra backup', drive2.folders.find((f) => f.name === 'Career Ka Dost - Staff Portal Backups').folders.flatMap((m) => m.files).length === 1)

  // employees are still discontinued, never deleted, after the fresh start
  const list = await post({ action: 'setActive', token: o, username: 'newperson2027', active: false })
  t('discontinue still works (rule unchanged)', list.ok, list)
  t('the discontinued employee row stays in Staff', (await rows('Staff')) === 4, await rows('Staff'))

  console.log(`\n${pass} passed, ${bad} failed`)
})()
