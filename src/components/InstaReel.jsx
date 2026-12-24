import { useEffect, useRef } from 'react'
import { InstagramColorIcon } from './icons'

/**
 * An Instagram reel shown on the site: our own copy of the video plays by itself (muted, on loop, only while on screen),
 * and a tap opens the same reel on Instagram. Video files live in public/videos (kept small: about 480x854, no sound).
 */
export function InstaReel({ reel }) {
  const ref = useRef(null)

  useEffect(() => {
    const v = ref.current
    if (!v) return undefined
    // People who ask for less motion see the still picture; a tap still opens the reel.
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined
    if (!('IntersectionObserver' in window)) {
      v.play().catch(() => {})
      return undefined
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.25 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
    <a
      href={reel.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${reel.title}: watch the reel on Instagram (opens in a new tab)`}
      className="group relative mx-auto block w-full max-w-[380px] lg:max-w-[280px] rounded-[2.2rem] bg-ink p-2.5 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] ring-1 ring-black/10 transition duration-300 hover:-translate-y-1"
    >
      <span className="relative block aspect-[9/16] overflow-hidden rounded-[1.7rem] bg-ink">
        <video ref={ref} className="h-full w-full object-cover" src={reel.src} poster={reel.poster} muted loop playsInline preload="none" aria-hidden />
        {/* Top: our handle, the way a reel shows it. */}
        <span className="pointer-events-none absolute inset-x-0 top-0 flex items-center gap-2 bg-gradient-to-b from-black/60 to-transparent px-3 pb-8 pt-3 text-white">
          <span className="rounded-full bg-gradient-to-tr from-[#feda75] via-[#d62976] to-[#4f5bd5] p-[2px]">
            <img src="/images/logo-mark-small.webp" alt="" width="28" height="28" className="h-7 w-7 rounded-full bg-white object-contain p-0.5" />
          </span>
          <span className="text-[13px] font-bold drop-shadow">careerkadost</span>
          <InstagramColorIcon className="ml-auto h-5 w-5 rounded-md bg-white p-0.5" />
        </span>
        {/* Bottom: the call to watch it on Instagram. */}
        <span className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-black/70 to-transparent px-3 pb-4 pt-12">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-bold text-ink shadow-lg transition group-hover:bg-brand">
            <InstagramColorIcon className="h-4 w-4" />
            Watch on Instagram
          </span>
        </span>
      </span>
    </a>
  )
}
