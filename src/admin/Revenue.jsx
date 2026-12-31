import { useEffect, useMemo, useState } from 'react'
import { card } from './format'
import { Message } from './Shared'
import { useCaller } from './useCaller'

/**
 * Revenue (owner only). Built from the same bills the "All invoices" tab reads, so it needs no change on the
 * Google side. "Received" is money actually collected, counted on the day it came in: what was paid when the
 * bill was made (on the bill's date) plus every later payment (on its own date). "Billed" is the bill totals
 * made in that period. Quarters, half-years and years follow the Indian financial year (April to March).
 * The service split shares each payment across that bill's services in proportion to their prices, so a
 * discount lowers every service on the bill equally.
 */

const round2 = (n) => Math.round((Number(n) || 0) * 100) / 100
const money = (n) => `Rs ${round2(n).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`
const COLORS = ['#f59e0b', '#2563eb', '#16a34a', '#dc2626', '#7c3aed', '#0891b2', '#db2777', '#65a30d', '#ea580c', '#475569']

// One bright colour per period box (background, then the big number's colour).
const TILE = {
  day: 'from-[#fff4d6] to-[#ffe08a] text-[#7a4a00]',
  week: 'from-[#dbeafe] to-[#93c5fd] text-[#1e3a8a]',
  month: 'from-[#dcfce7] to-[#86efac] text-[#14532d]',
  quarter: 'from-[#fce7f3] to-[#f9a8d4] text-[#831843]',
  half: 'from-[#ede9fe] to-[#c4b5fd] text-[#4c1d95]',
  year: 'from-[#ffedd5] to-[#fdba74] text-[#7c2d12]',
}

const pad = (n) => String(n).padStart(2, '0')
const iso = (d) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const fmt = (d) => `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`

/** Today in India, as a UTC-midnight Date (the bills store India dates). */
function todayIndia() {
  const s = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' })
  const [y, m, d] = s.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d))
}

/** The six periods, each [from, to] inclusive, as yyyy-mm-dd. */
function periods(today) {
  const y = today.getUTCFullYear()
  const m = today.getUTCMonth()
  const dow = (today.getUTCDay() + 6) % 7 // Monday = 0
  const weekStart = new Date(today.getTime() - dow * 86400000)
  const fyStartYear = m >= 3 ? y : y - 1
  const monthsIntoFy = (m - 3 + 12) % 12
  const qStart = new Date(Date.UTC(fyStartYear, 3 + Math.floor(monthsIntoFy / 3) * 3, 1))
  const hStart = new Date(Date.UTC(fyStartYear, 3 + Math.floor(monthsIntoFy / 6) * 6, 1))
  const fyStart = new Date(Date.UTC(fyStartYear, 3, 1))
  const qNo = Math.floor(monthsIntoFy / 3) + 1
  const hNo = Math.floor(monthsIntoFy / 6) + 1
  const fy = `FY ${fyStartYear}-${String(fyStartYear + 1).slice(2)}`
  const t = iso(today)
  return [
    { id: 'day', label: 'Today', sub: fmt(today), from: t, to: t },
    { id: 'week', label: 'This week', sub: `${fmt(weekStart)} to today`, from: iso(weekStart), to: t },
    { id: 'month', label: 'This month', sub: `${MONTHS[m]} ${y}`, from: iso(new Date(Date.UTC(y, m, 1))), to: t },
    { id: 'quarter', label: 'This quarter', sub: `Q${qNo} of ${fy} (from ${fmt(qStart)})`, from: iso(qStart), to: t },
    { id: 'half', label: 'This half-year', sub: `H${hNo} of ${fy} (from ${fmt(hStart)})`, from: iso(hStart), to: t },
    { id: 'year', label: 'This year', sub: `${fy} (from ${fmt(fyStart)})`, from: iso(fyStart), to: t },
  ]
}

/** Every rupee received, as {date, amount, inv}. */
function receipts(invoices) {
  const out = []
  invoices.forEach((inv) => {
    const later = (inv.payments || []).reduce((s, p) => s + (Number(p.amount) || 0), 0)
    const atBill = round2((Number(inv.amountPaid) || 0) - later)
    if (atBill > 0) out.push({ date: inv.date, amount: atBill, inv })
    ;(inv.payments || []).forEach((p) => {
      if (p.amount > 0) out.push({ date: p.date, amount: Number(p.amount), inv })
    })
  })
  return out
}

/** Shares an amount across a bill's services by price. A bill with no item list counts as "Other". */
function splitByService(amount, inv, into) {
  const items = (inv.items || []).filter((it) => it.price > 0)
  const sum = items.reduce((s, it) => s + it.price, 0)
  if (!sum) {
    into.set('Other', (into.get('Other') || 0) + amount)
    return
  }
  items.forEach((it) => {
    const name = it.name.trim() || 'Other'
    into.set(name, (into.get(name) || 0) + (amount * it.price) / sum)
  })
}

function summarise(invoices, period) {
  const inRange = (d) => d >= period.from && d <= period.to
  const got = receipts(invoices).filter((r) => inRange(r.date))
  const bills = invoices.filter((inv) => inRange(inv.date))
  const split = new Map()
  got.forEach((r) => splitByService(r.amount, r.inv, split))
  const slices = [...split.entries()].map(([name, value]) => ({ name, value: round2(value) })).filter((s) => s.value > 0).sort((a, b) => b.value - a.value)
  // Keep the pie readable: the 8 biggest services, then everything else together.
  const top = slices.slice(0, 8)
  const rest = slices.slice(8).reduce((s, x) => s + x.value, 0)
  if (rest > 0) top.push({ name: 'All other services', value: round2(rest) })
  return {
    received: round2(got.reduce((s, r) => s + r.amount, 0)),
    billed: round2(bills.reduce((s, inv) => s + (Number(inv.total) || 0), 0)),
    bills: bills.length,
    slices: top,
  }
}

function Pie({ slices }) {
  const total = slices.reduce((s, x) => s + x.value, 0)
  if (!total) return null
  const R = 90
  const C = 100
  // Where each slice starts: -90 degrees (12 o'clock) plus everything before it.
  const starts = slices.map((_, i) => -Math.PI / 2 + (slices.slice(0, i).reduce((a, x) => a + x.value, 0) / total) * 2 * Math.PI)
  const paths = slices.map((s, i) => {
    const frac = s.value / total
    const angle = starts[i]
    const color = COLORS[i % COLORS.length]
    if (frac >= 0.9999) return <circle key={s.name} cx={C} cy={C} r={R} fill={color} stroke="#fff" strokeWidth="2" />
    const a2 = angle + frac * 2 * Math.PI
    const x1 = C + R * Math.cos(angle)
    const y1 = C + R * Math.sin(angle)
    const x2 = C + R * Math.cos(a2)
    const y2 = C + R * Math.sin(a2)
    const d = `M${C},${C} L${x1},${y1} A${R},${R} 0 ${frac > 0.5 ? 1 : 0} 1 ${x2},${y2} Z`
    return (
      <path key={s.name} d={d} fill={color} stroke="#fff" strokeWidth="2">
        <title>{`${s.name}: ${money(s.value)} (${Math.round(frac * 100)}%)`}</title>
      </path>
    )
  })
  return (
    <svg viewBox="0 0 200 200" className="h-72 w-72 shrink-0 drop-shadow-md" role="img" aria-label="Revenue split by service">
      {paths}
    </svg>
  )
}

export function Revenue({ token, onAuthError }) {
  const run = useCaller(token, onAuthError)
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [pick, setPick] = useState('month')

  useEffect(() => {
    let alive = true
    run('listInvoices', {})
      .then((d) => {
        if (!alive) return
        setData(d)
        setError('')
      })
      .catch((err) => alive && setError(err.message))
    return () => {
      alive = false
    }
  }, [run])

  const list = useMemo(() => {
    if (!data) return []
    const ps = periods(todayIndia())
    return ps.map((p) => ({ ...p, ...summarise(data.invoices || [], p) }))
  }, [data])
  const chosen = list.find((p) => p.id === pick)
  const pieTotal = chosen ? chosen.slices.reduce((s, x) => s + x.value, 0) : 0

  return (
    <div className={card}>
      <h2 className="font-display text-2xl font-extrabold md:text-3xl">Revenue</h2>
      <p className="mt-2 text-ink-soft">
        Money received, counted on the day it came in (first payment on the bill date, later payments on their own dates). Quarter, half-year and year follow the
        financial year, April to March. Tap a box to see its service split.
      </p>
      <div className="mt-5 space-y-6">
        <Message>{error}</Message>
        {!data && !error ? <p className="font-semibold text-mute">Loading...</p> : null}
        {data ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPick(p.id)}
                  aria-pressed={pick === p.id}
                  className={`rounded-2xl bg-gradient-to-br p-5 text-left shadow-md transition hover:-translate-y-1 hover:shadow-lg ${TILE[p.id]} ${pick === p.id ? 'ring-4 ring-ink/70 ring-offset-2' : ''}`}
                >
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] opacity-80">{p.label}</p>
                  <p className="mt-2 font-display text-3xl font-extrabold">{money(p.received)}</p>
                  <p className="mt-1 text-sm font-bold opacity-80">received</p>
                  <p className="mt-3 text-sm font-semibold text-ink">
                    Billed {money(p.billed)} · {p.bills} {p.bills === 1 ? 'bill' : 'bills'}
                  </p>
                  <p className="mt-1 text-xs text-ink/70">{p.sub}</p>
                </button>
              ))}
            </div>

            {chosen ? (
              <div className="rounded-2xl border-2 border-brand bg-gradient-to-br from-white to-[#fff8e6] p-5 shadow-sm">
                <h3 className="text-xl font-extrabold">Split by service: {chosen.label.toLowerCase()}</h3>
                {pieTotal ? (
                  <div className="mt-4 flex flex-col items-center gap-6 md:flex-row md:items-start">
                    <Pie slices={chosen.slices} />
                    <ul className="w-full space-y-2">
                      {chosen.slices.map((s, i) => (
                        <li key={s.name} className="flex items-center justify-between gap-3 border-b border-line pb-2 text-sm">
                          <span className="flex items-center gap-2 font-bold">
                            <span className="inline-block h-3.5 w-3.5 shrink-0 rounded-sm" style={{ background: COLORS[i % COLORS.length] }} />
                            {s.name}
                          </span>
                          <span className="whitespace-nowrap font-semibold">
                            {money(s.value)} <span className="text-mute">({Math.round((s.value / pieTotal) * 100)}%)</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p className="mt-4 border border-dashed border-ink/25 px-4 py-6 text-center font-semibold text-mute">No money received in this period yet.</p>
                )}
              </div>
            ) : null}
          </>
        ) : null}
      </div>
    </div>
  )
}
