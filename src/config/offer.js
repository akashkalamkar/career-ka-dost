import { useEffect, useState } from 'react'

/**
 * A dated price offer. It switches ON by itself at `start` and OFF by itself after `end` (India time),
 * so nothing has to be changed by hand on the day. While it is on:
 *  - a still yellow strip shows at the top of every page (OfferStrip.jsx),
 *  - the plan named in `plan` shows the offer price on the Pricing page, its service page and the Nagpur page,
 *  - the booking form shows one line about it, with a button to choose it.
 * Enquiries for it are marked with `source` in the "Source" column of the leads sheet.
 *
 * FOR THE NEXT OFFER: change the values below. To end an offer early, set `end` to a time in the past.
 * The offer must have real dates (no "limited time" price that never ends).
 */
export const OFFER = {
  id: 'christmas-dmit-2026',
  plan: 'DMIT',
  title: 'Christmas offer',
  service: 'DMIT (Test & Report Counselling)',
  price: '₹1,600',
  originalPrice: '₹2,000',
  datesText: '22 to 28 Dec 2026',
  shortDates: '22–28 Dec',
  validText: 'Offer valid 22 to 28 Dec 2026',
  start: '2026-12-22T00:00:00+05:30',
  end: '2026-12-28T23:59:59+05:30',
  source: 'Christmas DMIT offer',
}

/** True while the offer is on. The page is prepared ahead of time without it, so it never shows early or late. */
export function offerActive(now = Date.now()) {
  return now >= Date.parse(OFFER.start) && now <= Date.parse(OFFER.end)
}

/**
 * Whether the offer is on, for a component. It is always false on the first draw (the same as the page
 * prepared ahead of time), then checked in the visitor's browser and re-checked every minute.
 */
export function useOfferActive() {
  const [active, setActive] = useState(false)
  useEffect(() => {
    const check = () => setActive(offerActive())
    check()
    const timer = window.setInterval(check, 60000)
    return () => window.clearInterval(timer)
  }, [])
  return active
}

/** The plan as shown: with the offer price while the offer is on and the plan is the offer's plan. */
export function withOffer(plan, active) {
  if (!active || !plan || plan.name !== OFFER.plan) return plan
  return { ...plan, price: OFFER.price, originalPrice: OFFER.originalPrice, offer: OFFER }
}

/** The service text for the booking form when the offer is chosen. */
export const offerServiceText = () => `${OFFER.service}, ${OFFER.title} ${OFFER.price}`
