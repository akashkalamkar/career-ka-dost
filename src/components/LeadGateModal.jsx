import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { BOOK_PATH, OPEN_LEAD_EVENT } from '../utils/leadForm'
import { LeadCard } from './LeadCard'

const STORAGE_KEY = 'ckd_lead_gate_done'

function readDismissed() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

function persistDismissed() {
  try {
    sessionStorage.setItem(STORAGE_KEY, '1')
  } catch {
    /* ignore */
  }
}

/**
 * The booking form as a pop-up. It opens by itself on a visitor's first visit, and any
 * "Book counselling" button opens it again. It shows exactly the same form card as the Contact page.
 */
export function LeadGateModal() {
  const titleId = useId()
  const closeRef = useRef(null)
  // Closed at first, so the page itself shows first (Google counts a pop-up covering the page on arrival
  // against a site on phones). It opens by itself after 10 seconds, once per visit; never on the staff portal.
  const [open, setOpen] = useState(false)
  const [session, setSession] = useState(0)
  const [service, setService] = useState('')
  const [source, setSource] = useState('')
  // True when the pop-up opened by itself (not from a "Book counselling" button). Such a pop-up closes by itself
  // after 10 more seconds, unless the visitor starts using the form (owner, 24 Dec 2026).
  const [auto, setAuto] = useState(false)
  const dialogRef = useRef(null)

  const dismiss = useCallback(() => {
    persistDismissed()
    setOpen(false)
  }, [])

  useEffect(() => {
    // Not on the staff portal, and not on the booking page (it already shows the same form).
    const skip = () => window.location.pathname.startsWith('/admin') || window.location.pathname.replace(/\/+$/, '') === BOOK_PATH
    if (readDismissed() || skip()) return
    const timer = window.setTimeout(() => {
      if (!readDismissed() && !skip()) {
        setService('')
        setSource('')
        setAuto(true)
        setOpen(true)
      }
    }, 10000)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    function onOpen(e) {
      setService(e.detail?.service || '')
      setSource(e.detail?.source || '')
      setSession((n) => n + 1)
      setAuto(false)
      setOpen(true)
    }
    window.addEventListener(OPEN_LEAD_EVENT, onOpen)
    return () => window.removeEventListener(OPEN_LEAD_EVENT, onOpen)
  }, [])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    function onKey(e) {
      if (e.key === 'Escape') dismiss()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, dismiss])

  useEffect(() => {
    if (!open || !auto) return
    const box = dialogRef.current
    const timer = window.setTimeout(() => {
      // Closed for this visit, like the close button; it does not open by itself again.
      persistDismissed()
      setOpen(false)
    }, 10000)
    // Any touch, click or typing inside the form means the visitor is using it: keep it open.
    const keep = (e) => {
      if (e.target === closeRef.current || closeRef.current?.contains(e.target)) return
      window.clearTimeout(timer)
      setAuto(false)
    }
    box?.addEventListener('pointerdown', keep)
    box?.addEventListener('keydown', keep)
    box?.addEventListener('input', keep)
    return () => {
      window.clearTimeout(timer)
      box?.removeEventListener('pointerdown', keep)
      box?.removeEventListener('keydown', keep)
      box?.removeEventListener('input', keep)
    }
  }, [open, auto])

  if (!open) return null

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto overscroll-contain p-3 sm:items-center sm:p-6"
      role="presentation"
    >
      <button type="button" className="fixed inset-0 bg-[#5c3b00]/40 backdrop-blur-sm" aria-label="Close dialog" onClick={dismiss} />

      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby={titleId} className="relative z-[101] my-auto w-full max-w-2xl">
        <button
          ref={closeRef}
          type="button"
          onClick={dismiss}
          aria-label="Close"
          className="absolute right-3 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ink shadow transition hover:bg-white"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
          </svg>
        </button>
        <LeadCard
          key={session}
          source={source || (service ? `Pricing page: ${service}` : 'lead-modal')}
          service={service}
          idPrefix="gate-"
          titleId={titleId}
          onSubmitted={persistDismissed}
          onClose={dismiss}
        />
      </div>
    </div>,
    document.body,
  )
}
