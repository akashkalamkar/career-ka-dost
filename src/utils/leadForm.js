import { trackEvent } from './analytics'

/** Name of the browser event that asks the booking pop-up to open. */
export const OPEN_LEAD_EVENT = 'ckd:open-lead'

/** The booking landing page: the same form as the pop-up, on its own page (also the address for Google and Meta ads). */
export const BOOK_PATH = '/book-counselling'

/**
 * Opens the booking pop-up. `service` (optional) is the service the visitor chose, e.g. on the Pricing page.
 * `source` (optional) is what the "Source" column of the leads sheet shows (e.g. an offer's name).
 */
export function openLeadForm({ service = '', source = '' } = {}) {
  window.dispatchEvent(new CustomEvent(OPEN_LEAD_EVENT, { detail: { service, source } }))
}

/**
 * Spread onto a "Book counselling" link: it opens the booking page (/book-counselling).
 * On that page itself, it jumps to the first field of the form instead.
 */
export const bookProps = {
  href: BOOK_PATH,
  onClick: (e) => {
    trackEvent('book_counselling_click')
    if (window.location.pathname.replace(/\/+$/, '') === BOOK_PATH) {
      e.preventDefault()
      const first = document.getElementById('book-studentName')
      first?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      first?.focus({ preventScroll: true })
    }
  },
}
