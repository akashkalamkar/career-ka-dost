import { useState } from 'react'
import { offerServiceText, useOfferActive } from '../config/offer'
import { trackEvent } from '../utils/analytics'
import { openLeadForm } from '../utils/leadForm'
import { KiteIcon, OfferIcon } from './OfferIcon'

const closedKey = (offer) => `ckd_offer_closed_${offer.id}`

function readClosed(offer) {
  try {
    return sessionStorage.getItem(closedKey(offer)) === '1'
  } catch {
    return false
  }
}

/**
 * The still offer strip above the menu, on every page except the staff portal, only while the offer is on
 * (see config/offer.js). Tapping it opens the booking form with the offer chosen. The ✕ hides it for this visit.
 */
export function OfferStrip({ path }) {
  const offer = useOfferActive()
  // The ids of offers closed in this visit. The strip is never in the page prepared ahead of time (no offer there).
  const [closedIds, setClosedIds] = useState([])

  if (!offer || closedIds.includes(offer.id) || readClosed(offer) || path === '/admin') return null

  function book() {
    trackEvent('offer_strip_click', { offer: offer.id })
    openLeadForm({ service: offerServiceText(offer), source: offer.source })
  }

  function close() {
    try {
      sessionStorage.setItem(closedKey(offer), '1')
    } catch {
      /* ignore */
    }
    setClosedIds((ids) => [...ids, offer.id])
  }

  return (
    <div className="relative overflow-hidden border-b border-brand-deep bg-brand text-ink print:hidden" role="region" aria-label={offer.title}>
      {/* Festival look: kites at both ends (Makar Sankranti), or a tricolour line under the strip (Republic Day). */}
      {offer.theme === 'kite' ? (
        <span className="pointer-events-none absolute inset-y-0 left-3 hidden items-center gap-2 lg:flex" aria-hidden>
          <KiteIcon className="h-9 w-6 -rotate-12" />
          <KiteIcon className="h-7 w-5 rotate-12" colors={['#2BA35E', '#FFF1C2']} />
        </span>
      ) : null}
      {offer.theme === 'kite' ? (
        <span className="pointer-events-none absolute inset-y-0 right-12 hidden items-center gap-2 lg:flex" aria-hidden>
          <KiteIcon className="h-7 w-5 -rotate-6" colors={['#F25C8F', '#FFF1C2']} />
          <KiteIcon className="h-9 w-6 rotate-12" colors={['#1F7AE0', '#FFF1C2']} />
        </span>
      ) : null}
      {offer.theme === 'tricolour' ? (
        <span className="pointer-events-none absolute inset-x-0 bottom-0 flex h-1" aria-hidden>
          <span className="flex-1 bg-[#FF9933]" />
          <span className="flex-1 bg-white" />
          <span className="flex-1 bg-[#138808]" />
        </span>
      ) : null}
      <button type="button" onClick={book} className="block w-full py-2.5 pl-3 pr-10 sm:px-12 text-center text-sm leading-snug hover:bg-brand-deep md:text-base">
        <OfferIcon offer={offer} />{' '}
        <strong>{offer.title}:</strong> {offer.short}
        <span className="hidden sm:inline">{offer.shortMore}</span>
        {offer.price ? '' : ' ·'}{' '}
        {offer.price ? (
          <strong className="whitespace-nowrap">
            {offer.price} <s className="font-semibold text-ink-soft decoration-[#a40000] decoration-2">{offer.originalPrice}</s>
          </strong>
        ) : (
          <strong className="whitespace-nowrap">{offer.deal}</strong>
        )}
        {offer.extra ? <span className="hidden lg:inline"> + {offer.extra}</span> : null}
        <span className="whitespace-nowrap"> · {offer.shortDates}</span>
        <span className="ml-2 whitespace-nowrap font-extrabold underline decoration-2 underline-offset-4">Book now →</span>
      </button>
      <button
        type="button"
        onClick={close}
        aria-label="Close offer"
        className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full hover:bg-white/60"
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
          <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  )
}
