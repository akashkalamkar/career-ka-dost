import { useEffect, useState } from 'react'

/**
 * Dated price offers. Each one switches ON by itself at `start` and OFF by itself after `end` (India time),
 * so nothing has to be changed by hand on the day. At most one offer is on at any time (the first one in the
 * list whose dates match now). While an offer is on:
 *  - a still yellow strip shows at the top of every page (OfferStrip.jsx),
 *  - the plan named in `plan` shows the offer price on the Pricing page, its service page and the Nagpur page,
 *  - the booking form shows one line about it, with a button to choose it.
 * Enquiries for it are marked with `source` in the "Source" column of the leads sheet.
 *
 * FOR THE NEXT OFFER: add an entry below with real dates (no "limited time" price that never ends).
 * Dates must not overlap. To end an offer early, set its `end` to a time in the past.
 */
export const OFFERS = [
  {
    id: 'christmas-dmit-2026',
    plan: 'DMIT',
    title: 'Christmas offer',
    emoji: '🎄',
    service: 'DMIT (Test & Report Counselling)',
    price: '₹1,600',
    originalPrice: '₹2,000',
    extra: '',
    datesText: '22 to 28 Dec 2026',
    shortDates: '22–28 Dec',
    endText: '28 Dec',
    validText: 'Offer valid 22 to 28 Dec 2026',
    start: '2026-12-22T00:00:00+05:30',
    end: '2026-12-28T23:59:59+05:30',
    source: 'Christmas DMIT offer',
  },
  {
    id: 'newyear-dmit-2027',
    plan: 'DMIT',
    title: 'New Year offer',
    emoji: '🎉',
    service: 'DMIT (Test & Report Counselling)',
    price: '₹1,600',
    originalPrice: '₹2,000',
    extra: 'Free 1-1 career counselling with parents (worth ₹214)',
    datesText: '29 Dec 2026 to 4 Jan 2027',
    shortDates: '29 Dec–4 Jan',
    endText: '4 Jan',
    validText: 'Offer valid 29 Dec 2026 to 4 Jan 2027, with a free 1-1 career counselling session with parents (worth ₹214)',
    start: '2026-12-29T00:00:00+05:30',
    end: '2027-01-04T23:59:59+05:30',
    source: 'New Year DMIT offer',
  },
]

/** The offer that is on at `now`, or null. The page is prepared ahead of time without it, so it never shows early or late. */
export function activeOffer(now = Date.now()) {
  return OFFERS.find((o) => now >= Date.parse(o.start) && now <= Date.parse(o.end)) || null
}

/** True while any offer is on. */
export function offerActive(now = Date.now()) {
  return activeOffer(now) !== null
}

/**
 * The offer that is on, for a component (or null). It is always null on the first draw (the same as the page
 * prepared ahead of time), then checked in the visitor's browser and re-checked every minute, so one offer
 * hands over to the next by itself.
 */
export function useOfferActive() {
  const [offer, setOffer] = useState(null)
  useEffect(() => {
    const check = () => setOffer(activeOffer())
    check()
    const timer = window.setInterval(check, 60000)
    return () => window.clearInterval(timer)
  }, [])
  return offer
}

/** The plan as shown: with the offer price while an offer is on and the plan is that offer's plan. */
export function withOffer(plan, offer) {
  if (!offer || !plan || plan.name !== offer.plan) return plan
  return { ...plan, price: offer.price, originalPrice: offer.originalPrice, offer }
}

/** The service text for the booking form when the offer is chosen. */
export const offerServiceText = (offer) => `${offer.service}, ${offer.title} ${offer.price}${offer.extra ? ` + ${offer.extra}` : ''}`
