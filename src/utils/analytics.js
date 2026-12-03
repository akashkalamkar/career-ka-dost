import { SITE } from '../config/site'

/**
 * Visitor statistics and ad tracking.
 *
 * - Google Analytics 4 (SITE.gaMeasurementId): which pages are read, where visitors come from, and how many
 *   tap Book counselling, WhatsApp, Call or send the form.
 * - Meta Pixel (SITE.metaPixelId), for Facebook / Instagram ads: PageView on every page, Lead when the
 *   booking form is sent, Contact on WhatsApp and Call taps.
 *
 * Each one is switched on by its ID; nothing is loaded while the ID is empty, and nothing at all on the staff
 * portal (/admin). The Google and Meta scripts are fetched after the page has loaded, so they never slow the
 * website down (calls made before that are queued and sent once the script arrives).
 */

const ID = (SITE.gaMeasurementId || '').trim()
const PIXEL = (SITE.metaPixelId || '').trim()
let started = false

/** Meta Pixel event for each of our own event names (others are not sent to Meta). */
const META_EVENTS = { generate_lead: 'Lead', whatsapp_click: 'Contact', phone_click: 'Contact' }

function gtag() {
  // Google's own snippet: it expects the `arguments` object itself, not an array.
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push(arguments)
}

/** Meta's own fbq queue (the same as the first part of Meta's base code), without loading its script yet. */
function fbq() {
  if (!window.fbq) {
    const n = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments)
    }
    if (!window._fbq) window._fbq = n
    n.push = n
    n.loaded = true
    n.version = '2.0'
    n.queue = []
    window.fbq = n
  }
  window.fbq(...arguments)
}

function addScript(src) {
  const s = document.createElement('script')
  s.async = true
  s.src = src
  document.head.appendChild(s)
}

function start() {
  if (started) return
  started = true
  if (ID) {
    gtag('js', new Date())
    gtag('config', ID, { send_page_view: false })
  }
  if (PIXEL) fbq('init', PIXEL)
  const load = () => {
    if (ID) addScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ID)}`)
    if (PIXEL) addScript('https://connect.facebook.net/en_US/fbevents.js')
  }
  if (document.readyState === 'complete') setTimeout(load, 1500)
  else window.addEventListener('load', () => setTimeout(load, 1500), { once: true })
  document.addEventListener('click', onClick, true)
}

const enabled = () => Boolean(ID || PIXEL)
const onPortal = () => window.location.pathname.startsWith('/admin')

/** Records one page view. Called by App.jsx whenever the visitor opens a page. */
export function trackPageView() {
  if (!enabled() || onPortal()) return
  start()
  if (ID) gtag('event', 'page_view', { page_location: window.location.href, page_path: window.location.pathname, page_title: document.title })
  if (PIXEL) fbq('track', 'PageView')
}

/** Records one action, e.g. trackEvent('whatsapp_click'). */
export function trackEvent(name, params = {}) {
  if (!enabled() || onPortal() || !started) return
  if (ID) gtag('event', name, { page_path: window.location.pathname, ...params })
  const meta = META_EVENTS[name]
  if (PIXEL && meta) fbq('track', meta, params.form ? { content_name: params.form } : {})
}

/** Calls, emails and WhatsApp links anywhere on the website. */
function onClick(e) {
  const a = e.target.closest?.('a[href]')
  if (!a) return
  const href = a.getAttribute('href')
  if (href.startsWith('tel:')) trackEvent('phone_click')
  else if (href.startsWith('mailto:')) trackEvent('email_click')
  else if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) trackEvent('whatsapp_click')
}
