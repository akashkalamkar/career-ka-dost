import { useEffect, useRef } from 'react'

/**
 * A row of cards that keeps gliding slowly to the left, without stopping, round and round (3 cards visible on a
 * laptop, 2 on a tablet, 1 on a phone). It pauses while the mouse is on it or a finger holds it. The ‹ › buttons
 * on the sides glide it one card back or forward. Anyone who has asked their device for less motion gets a still
 * row that only the buttons move. The list is drawn twice, side by side, so the end joins the start seamlessly.
 */

const GAP = 24 // px, the same as gap-6

export function ReviewMarquee({ items, renderItem, label, speed = 35 }) {
  const wrapRef = useRef(null)
  const trackRef = useRef(null)
  const state = useRef({ x: 0, target: null, held: false, last: 0, unit: 0 })

  useEffect(() => {
    const wrap = wrapRef.current
    const track = trackRef.current
    if (!wrap || !track) return undefined
    const measure = () => {
      const first = track.querySelector('li')
      state.current.unit = first ? first.offsetWidth + GAP : 0
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(wrap)
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    let raf
    const tick = (t) => {
      const s = state.current
      const dt = s.last ? Math.min(t - s.last, 100) / 1000 : 0
      s.last = t
      const loop = s.unit * items.length
      if (s.target !== null) {
        const d = s.target - s.x
        if (Math.abs(d) < 0.5) {
          s.x = s.target
          s.target = null
        } else s.x += d * Math.min(1, dt * 7)
      } else if (!s.held && !reduce) s.x += speed * dt
      if (loop > 0) {
        if (s.x >= loop) {
          s.x -= loop
          if (s.target !== null) s.target -= loop
        } else if (s.x < 0) {
          s.x += loop
          if (s.target !== null) s.target += loop
        }
      }
      track.style.transform = `translate3d(${-s.x}px,0,0)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [items.length, speed])

  const step = (dir) => {
    const s = state.current
    if (!s.unit) return
    const base = s.target ?? s.x
    s.target = (Math.round(base / s.unit) + dir) * s.unit
  }
  const hold = {
    onPointerEnter: () => (state.current.held = true),
    onPointerLeave: () => (state.current.held = false),
    onPointerDown: () => (state.current.held = true),
    onPointerUp: (e) => e.pointerType !== 'mouse' && (state.current.held = false),
    onPointerCancel: () => (state.current.held = false),
  }
  const arrow =
    'absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border-2 border-brand-deep bg-white/95 text-xl font-bold text-ink shadow-lg transition hover:bg-brand md:h-12 md:w-12'
  const cardWidth = 'w-full shrink-0 sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]'

  return (
    <div className="relative" aria-roledescription="carousel" aria-label={label}>
      <div ref={wrapRef} className="overflow-hidden touch-pan-y" {...hold}>
        <ul ref={trackRef} className="flex gap-6 will-change-transform">
          {items.map((it, i) => renderItem(it, `a-${i}`, cardWidth, false))}
          {items.map((it, i) => renderItem(it, `b-${i}`, cardWidth, true))}
        </ul>
      </div>
      <button type="button" onClick={() => step(-1)} className={`${arrow} left-1 sm:-left-5`} aria-label="Previous">
        &#8249;
      </button>
      <button type="button" onClick={() => step(1)} className={`${arrow} right-1 sm:-right-5`} aria-label="Next">
        &#8250;
      </button>
    </div>
  )
}
