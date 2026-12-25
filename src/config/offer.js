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
 * `plan` (one plan name) or `plans` (several) say which Pricing plans show the offer. An offer with no single price
 * (`price: ''`) shows `deal` (for example "Up to 10% off") instead, and the plan keeps its normal price.
 * `theme` ('kite' or 'tricolour') gives the top strip a festival look and a drawn icon instead of the emoji.
 * `short` / `shortMore` are the service words in the top strip (`shortMore` is hidden on phones).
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
    short: 'DMIT',
    shortMore: ' Test + Report Counselling',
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
    short: 'DMIT',
    shortMore: ' Test + Report Counselling',
  },
  {
    id: 'sankranti-dmit-2027',
    plan: 'DMIT',
    title: 'Makar Sankranti offer',
    emoji: '🪁',
    service: 'DMIT (Test & Report Counselling)',
    price: '₹1,700',
    originalPrice: '₹2,000',
    extra: 'Free 1-1 career counselling (worth ₹214)',
    datesText: '12 to 18 Jan 2027',
    shortDates: '12–18 Jan',
    endText: '18 Jan',
    validText: 'Offer valid 12 to 18 Jan 2027: 15% off, with a free 1-1 career counselling session (worth ₹214)',
    start: '2027-01-12T00:00:00+05:30',
    end: '2027-01-18T23:59:59+05:30',
    source: 'Makar Sankranti DMIT offer',
    theme: 'kite',
    short: 'DMIT',
    shortMore: ' Test + Report Counselling',
  },
  {
    // Owner (25 Dec 2026): "up to 10%" off the engineering and medical admission packages; the exact discount is decided per family.
    id: 'republic-admission-2027',
    plans: ['Engineering Counselling', 'Medical Counselling'],
    title: 'Republic Day offer',
    emoji: '🇮🇳',
    service: 'Engineering or Medical Admission Counselling (NEET, JEE, MHT CET)',
    price: '',
    originalPrice: '',
    deal: 'Up to 10% off',
    extra: '',
    datesText: '22 to 31 Jan 2027',
    shortDates: '22–31 Jan',
    endText: '31 Jan',
    validText: 'Up to 10% off, offer valid 22 to 31 Jan 2027',
    start: '2027-01-22T00:00:00+05:30',
    end: '2027-01-31T23:59:59+05:30',
    source: 'Republic Day admission offer',
    theme: 'tricolour',
    short: 'NEET & JEE',
    shortMore: ' Admission Counselling',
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
  if (!offer || !plan) return plan
  const names = offer.plans || [offer.plan]
  if (!names.includes(plan.name)) return plan
  if (!offer.price) return { ...plan, offer }
  return { ...plan, price: offer.price, originalPrice: offer.originalPrice, offer }
}

/** The offer's price words: "₹1,700" or, for an offer without one price, its deal ("Up to 10% off"). */
export const offerDeal = (offer) => offer.price || offer.deal

/** The service text for the booking form when the offer is chosen. */
export const offerServiceText = (offer) => `${offer.service}, ${offer.title} ${offerDeal(offer)}${offer.extra ? ` + ${offer.extra}` : ''}`
