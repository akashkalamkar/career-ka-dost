import { useEffect, useId, useState } from 'react'
import { SITE } from '../config/site'
import { TESTIMONIALS } from '../config/testimonials'
import { container } from '../config/ui'
import { QuoteArt } from './Art3D'
import { SectionHeading } from './SectionHeading'

/**
 * Student testimonials, each card drawn like the Canva "Student Testimonial" design (same colours, Poppins for
 * the heading and Open Sans for the text). Shown as a slideshow: one card at a time, the next one comes after
 * 5 seconds. It waits while the mouse is on the card or while a finger holds it, and the dots / arrows jump.
 * Data: src/config/testimonials.js (rating can be 4.5 - a half star is shown).
 */

const SLIDE_MS = 5000

const YELLOW = '#ffd51e'
const BEIGE = '#e0e0cb'
const STAR = '#ffb600'
const PAPER = '#f6f6f6'
const body = { fontFamily: "'Open Sans', sans-serif" }
const heading = { fontFamily: "'Poppins', sans-serif" }

const STAR_PATH = 'M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z'

/** Full, half or empty star. */
function Star({ fill }) {
  const id = useId()
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden>
      {fill === 'half' ? (
        <defs>
          <linearGradient id={id}>
            <stop offset="50%" stopColor={STAR} />
            <stop offset="50%" stopColor={BEIGE} />
          </linearGradient>
        </defs>
      ) : null}
      <path d={STAR_PATH} fill={fill === 'full' ? STAR : fill === 'half' ? `url(#${id})` : BEIGE} />
    </svg>
  )
}

function Stars({ rating = 5 }) {
  const stars = [1, 2, 3, 4, 5].map((n) => (rating >= n ? 'full' : rating >= n - 0.5 ? 'half' : 'empty'))
  return (
    <span className="flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {stars.map((f, i) => (
        <Star key={i} fill={f} />
      ))}
    </span>
  )
}

function QuoteMark({ className = '', flip = false }) {
  return (
    <svg viewBox="0 0 64 48" className={className} fill={BEIGE} aria-hidden style={flip ? { transform: 'rotate(180deg)' } : undefined}>
      <path d="M0 48V28C0 12 8 2 24 0l2 8C17 10 13 15 13 22h13v26H0Zm38 0V28C38 12 46 2 62 0l2 8c-9 2-13 7-13 14h13v26H38Z" />
    </svg>
  )
}

/** Placeholder picture (sky, cloud and hills, like the design's empty photo frame) until a real photo is added. */
function DummyPhoto() {
  return (
    <svg viewBox="0 0 120 110" className="h-full w-full" aria-hidden>
      <rect width="120" height="110" fill="#e6f5fd" />
      <ellipse cx="72" cy="24" rx="16" ry="9" fill="#fff" />
      <ellipse cx="60" cy="27" rx="10" ry="7" fill="#fff" />
      <path d="M0 74 Q40 58 78 70 T120 66 V110 H0Z" fill="#bcd956" />
      <path d="M0 92 Q50 74 120 84 V110 H0Z" fill="#8ca000" />
    </svg>
  )
}

function Card({ t }) {
  return (
    <article className="relative flex h-full w-[min(360px,calc(100vw-2.5rem))] flex-col overflow-hidden shadow-xl" style={{ ...body, background: PAPER }}>
      {/* yellow bars */}
      <span className="absolute left-0 top-0 h-[92px] w-[10px]" style={{ background: YELLOW }} aria-hidden />
      <span className="absolute right-0 top-[120px] h-[150px] w-[10px]" style={{ background: YELLOW }} aria-hidden />

      <header className="flex items-start justify-between px-6 pt-5">
        <p className="leading-none text-black" style={heading}>
          <span className="block text-[24px]">Student</span>
          <span className="block text-[30px] font-black tracking-tight">Testimonial</span>
        </p>
        <span className="flex flex-col items-center">
          <img src={SITE.logoSmallUrl} alt="Career Ka Dost logo" width={40} height={40} loading="lazy" className="h-[40px] w-[40px] object-contain" />
          <span className="mt-0.5 text-[10px] font-bold leading-none text-black" style={heading}>
            Career Ka <span style={{ color: STAR }}>Dost</span>
          </span>
          <span className="mt-0.5 text-[5px] font-bold uppercase tracking-wider text-black/70">Ask before you decide</span>
        </span>
      </header>

      {/* beige frame */}
      <div className="relative mx-4 mb-3 mt-4 flex-1 rounded-[18px] border-[6px] px-3 pb-7 pt-3" style={{ borderColor: BEIGE }}>
        <div className="flex gap-3">
          <div className="min-w-0 flex-1">
            <QuoteMark className="h-7 w-9" />
            <p className="mt-4 text-[18px] font-bold leading-tight text-black">{t.name}</p>
            {t.college ? <p className="mt-1 text-[11px] uppercase italic leading-snug text-black">{t.college}</p> : null}
            <p className="mt-1 text-[12px] italic text-black">{t.status}</p>
          </div>
          <div className="h-[118px] w-[118px] shrink-0 overflow-hidden rounded-[16px]">
            {t.photo ? <img src={t.photo} alt={t.name} loading="lazy" width={118} height={118} className="h-full w-full object-cover" /> : <DummyPhoto />}
          </div>
        </div>
        <div className="mt-3">
          <Stars rating={t.rating} />
        </div>
        <blockquote className="mt-2 text-[14px] leading-[1.5] text-black">{t.quote}</blockquote>
        <QuoteMark className="absolute bottom-1.5 right-2 h-6 w-8" flip />
      </div>

      <footer className="flex items-end justify-between px-5 pb-3">
        <p className="text-[10px] font-bold text-black">
          Get in Touch | <span aria-hidden>&#9742;</span> {SITE.phonePretty.replace('+91 ', '')}
        </p>
        <span className="grid grid-cols-4 gap-x-1 text-[11px] font-black leading-none" style={{ color: '#f7c04a' }} aria-hidden>
          <span />
          <span />
          <span />
          <span>&times;</span>
          <span>&times;</span>
          <span>&times;</span>
          <span>&times;</span>
          <span>&times;</span>
        </span>
      </footer>
    </article>
  )
}

export function Testimonials() {
  const count = TESTIMONIALS.length
  const [index, setIndex] = useState(0)
  const [held, setHeld] = useState(false)
  // Next card every 5 seconds, unless the card is being held / hovered, or the visitor asked for less motion.
  useEffect(() => {
    if (count < 2 || held || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined
    const t = setTimeout(() => setIndex((i) => (i + 1) % count), SLIDE_MS)
    return () => clearTimeout(t)
  }, [index, held, count])

  const go = (i) => setIndex((i + count) % count)
  const hold = { onPointerEnter: () => setHeld(true), onPointerLeave: () => setHeld(false), onPointerDown: () => setHeld(true), onPointerUp: (e) => e.pointerType !== 'mouse' && setHeld(false), onPointerCancel: () => setHeld(false), onFocus: () => setHeld(true), onBlur: () => setHeld(false) }
  const arrow = 'flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-brand-deep bg-white text-xl font-bold text-ink shadow-md transition hover:bg-brand'

  return (
    <section id="testimonials" className="scroll-mt-20 overflow-x-clip bg-paper-2 py-20 md:py-28">
      <div className={container}>
        <SectionHeading
          eyebrow="Student testimonials"
          title="In their own words."
          subtitle="Real students and parents on what changed once they had clear, personal guidance."
          art={<QuoteArt className="max-w-[14rem]" />}
        />
      </div>
      <div className={`${container} mt-4`} aria-roledescription="carousel" aria-label="Student testimonials">
        <div className="flex items-center justify-center gap-3 sm:gap-8">
          {count > 1 ? (
            <button type="button" onClick={() => go(index - 1)} className={`${arrow} hidden sm:flex`} aria-label="Previous testimonial">
              &#8249;
            </button>
          ) : null}
          {/* All cards sit in the same spot; only the current one is visible, so the height never jumps. */}
          <div className="grid touch-pan-y select-none py-4" {...hold}>
            {TESTIMONIALS.map((t, i) => (
              <div
                key={t.name}
                className={`[grid-area:1/1] transition-all duration-700 ease-out ${i === index ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-6 opacity-0'}`}
                aria-hidden={i !== index}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
              >
                <Card t={t} />
              </div>
            ))}
          </div>
          {count > 1 ? (
            <button type="button" onClick={() => go(index + 1)} className={`${arrow} hidden sm:flex`} aria-label="Next testimonial">
              &#8250;
            </button>
          ) : null}
        </div>
        {count > 1 ? (
          <div className="mt-4 flex items-center justify-center gap-3">
            <button type="button" onClick={() => go(index - 1)} className={`${arrow} sm:hidden`} aria-label="Previous testimonial">
              &#8249;
            </button>
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.name}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show testimonial ${i + 1}: ${t.name}`}
                aria-current={i === index}
                className={`h-2.5 rounded-full transition-all ${i === index ? 'w-8 bg-brand-deep' : 'w-2.5 bg-ink/25 hover:bg-ink/50'}`}
              />
            ))}
            <button type="button" onClick={() => go(index + 1)} className={`${arrow} sm:hidden`} aria-label="Next testimonial">
              &#8250;
            </button>
          </div>
        ) : null}
      </div>
    </section>
  )
}
