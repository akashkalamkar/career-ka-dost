import { useEffect, useState, useSyncExternalStore } from 'react'

/**
 * A slideshow of cards: 3 side by side on a laptop (2 on a tablet, 1 on a phone). After 5 seconds the next set
 * fades in, then the next, and round again. It waits while the mouse is on the cards or a finger holds them, and
 * the dots jump to a set and the side arrows step through. When there are fewer cards than fit, they simply stand still.
 * Every set is full: the last one is filled up from the start of the list.
 */

const SLIDE_MS = 5000
const QUERIES = [
  ['(min-width: 1024px)', 3],
  ['(min-width: 640px)', 2],
]

function perViewNow(max) {
  const hit = QUERIES.find(([q]) => window.matchMedia(q).matches)
  return Math.min(hit ? hit[1] : 1, max)
}

function subscribe(cb) {
  const lists = QUERIES.map(([q]) => window.matchMedia(q))
  lists.forEach((l) => l.addEventListener('change', cb))
  return () => lists.forEach((l) => l.removeEventListener('change', cb))
}

export function CardSlider({ items, renderItem, label, max = 3, arrowTop = '50%' }) {
  const perView = useSyncExternalStore(
    subscribe,
    () => perViewNow(max),
    () => max,
  )
  const count = items.length
  const pages = count > perView ? Math.ceil(count / perView) : 1
  const [page, setPage] = useState(0)
  const [held, setHeld] = useState(false)
  const current = page % pages

  useEffect(() => {
    if (pages < 2 || held || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined
    const t = setTimeout(() => setPage((p) => (p + 1) % pages), SLIDE_MS)
    return () => clearTimeout(t)
  }, [current, held, pages])

  const go = (p) => setPage((p + pages) % pages)
  const hold = {
    onPointerEnter: () => setHeld(true),
    onPointerLeave: () => setHeld(false),
    onPointerDown: () => setHeld(true),
    onPointerUp: (e) => e.pointerType !== 'mouse' && setHeld(false),
    onPointerCancel: () => setHeld(false),
  }
  const shown = Math.min(perView, count)
  const cols = { gridTemplateColumns: `repeat(${shown}, minmax(0, 1fr))` }
  const arrow =
    'absolute z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border-2 border-brand-deep bg-white/95 text-xl font-bold text-ink shadow-lg transition hover:bg-brand md:h-12 md:w-12'

  return (
    <div aria-roledescription="carousel" aria-label={label}>
      {/* The arrows sit on the left and right sides of the cards (half-way down, or level with the photo when
          arrowTop is given), so they are easy to reach. */}
      <div className="relative">
        {/* All sets sit in the same spot; only the current one is visible, so the height never jumps. */}
        <div className="grid touch-pan-y" {...hold}>
          {Array.from({ length: pages }, (_, p) => (
            <ul
              key={p}
              className={`grid gap-6 [grid-area:1/1] transition-all duration-700 ease-out ${p === current ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-6 opacity-0'}`}
              style={cols}
              aria-hidden={p !== current}
              aria-roledescription="slide"
              aria-label={`${p + 1} of ${pages}`}
            >
              {Array.from({ length: shown }, (_, k) => {
                const i = (p * shown + k) % count
                return renderItem(items[i], `${p}-${k}`)
              })}
            </ul>
          ))}
        </div>
        {pages > 1 ? (
          <>
            <button type="button" onClick={() => go(current - 1)} className={`${arrow} left-1 sm:-left-5`} style={{ top: arrowTop }} aria-label="Previous">
              &#8249;
            </button>
            <button type="button" onClick={() => go(current + 1)} className={`${arrow} right-1 sm:-right-5`} style={{ top: arrowTop }} aria-label="Next">
              &#8250;
            </button>
          </>
        ) : null}
      </div>
      {pages > 1 ? (
        <div className="mt-6 flex items-center justify-center gap-1">
          {Array.from({ length: pages }, (_, p) => (
            <button key={p} type="button" onClick={() => go(p)} aria-label={`Show set ${p + 1}`} aria-current={p === current} className="group flex h-11 items-center px-1">
              {/* The dot is small; the button around it is 44px tall so it is easy to tap. */}
              <span className={`block h-2.5 rounded-full transition-all ${p === current ? 'w-8 bg-brand-deep' : 'w-2.5 bg-ink/25 group-hover:bg-ink/50'}`} />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
