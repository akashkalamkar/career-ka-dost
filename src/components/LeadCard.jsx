import { useState } from 'react'
import { offerServiceText, useOfferActive } from '../config/offer'
import { SITE } from '../config/site'
import { btnPrimary } from '../config/ui'
import { trackEvent } from '../utils/analytics'
import { buildLeadMessage, EMPTY_LEAD } from '../utils/lead'
import { submitLead } from '../utils/submitLead'
import { openWhatsApp } from '../utils/whatsapp'
import { LeadFields } from './LeadFields'
import { CapIcon, LockIcon } from './icons'
import { OfferIcon } from './OfferIcon'

/**
 * THE booking form. The same component is used for the pop-up and for the Contact page,
 * so both always look and behave exactly the same.
 *
 * `source` is what the "Source" column of the leads sheet shows ('lead-modal' = Welcome pop-up, 'lead-form' = Contact
 * page form; any other text is shown as it is). `service` (optional) is the service chosen on the Pricing page.
 *
 * @param {{ source: string, idPrefix: string, service?: string, onSubmitted?: () => void, onClose?: () => void, titleId?: string }} props
 */
export function LeadCard({ source: givenSource, idPrefix, service: givenService = '', onSubmitted, onClose, titleId }) {
  const [values, setValues] = useState(EMPTY_LEAD)
  const [submitted, setSubmitted] = useState(false)
  // While a dated offer is on (config/offer.js), one line about it, with a button that chooses it.
  const offer = useOfferActive()
  const [offerPicked, setOfferPicked] = useState(false)
  const picked = offerPicked && offer
  const service = picked ? offerServiceText(offer) : givenService
  const source = picked ? `${offer.source} (${givenSource})` : givenSource
  const showOffer = Boolean(offer) && !offerPicked && givenSource !== offer.source

  function handleChange(e) {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
    submitLead({ source, ...values })
    trackEvent('generate_lead', { form: source })
    openWhatsApp({ phoneE164: SITE.whatsappE164, message: buildLeadMessage(SITE.name, values, service) })
    onSubmitted?.()
  }

  if (submitted) {
    return (
      <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-2xl" role="status">
        <div className="border-t-8 border-brand p-8 md:p-10">
          <p id={titleId} className="font-display text-3xl font-extrabold">Thank you. You&rsquo;re all set.</p>
          <p className="mt-4 max-w-md leading-relaxed text-ink-soft">
            We&rsquo;ve opened WhatsApp with your details. If it didn&rsquo;t open, use the green WhatsApp button and our team will
            respond shortly.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <button
              type="button"
              className="text-sm font-bold underline decoration-brand decoration-2 underline-offset-4"
              onClick={() =>
                openWhatsApp({
                  phoneE164: SITE.whatsappE164,
                  message: `Follow-up: ${values.studentName}, ${values.phone}, ${values.email}`,
                })
              }
            >
              Open WhatsApp again
            </button>
            {onClose ? (
              <button type="button" className={btnPrimary} onClick={onClose}>
                Close
              </button>
            ) : null}
          </div>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="overflow-hidden rounded-2xl border border-line bg-white shadow-2xl">
      <div className="flex items-center gap-4 border-b border-line border-t-8 border-t-brand bg-paper-2 px-6 py-6 pr-16 md:px-10">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand text-ink shadow-[0_3px_0_0_#b97f00]">
          <CapIcon className="h-6 w-6" />
        </span>
        <div>
          <p id={titleId} className="font-display text-xl font-extrabold leading-tight md:text-2xl">
            Book counselling
          </p>
          {service ? (
            <p className="mt-0.5 text-sm leading-snug text-ink-soft">
              You are booking: <strong className="text-ink">{service}</strong>
            </p>
          ) : (
            <p className="mt-0.5 text-sm leading-snug text-ink-soft">
              Career guidance for every student: Class 9 to 12, engineering, medical, Law, BBA, MBA, B.Sc, BCA and more.
            </p>
          )}
        </div>
      </div>
      {showOffer ? (
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-brand-deep bg-brand px-6 py-3 text-sm md:px-10">
          <p className="leading-snug">
            <OfferIcon offer={offer} />{' '}
            <strong>{offer.title}:</strong> {offer.short}{' '}
            {offer.price ? (
              <>
                {offer.price} <s className="text-ink-soft decoration-[#a40000] decoration-2">{offer.originalPrice}</s>
              </>
            ) : (
              <>· {offer.deal},</>
            )}{' '}
            till {offer.endText}
            {offer.extra ? <span className="block text-ink-soft">+ {offer.extra}</span> : null}
          </p>
          <button type="button" onClick={() => setOfferPicked(true)} className="whitespace-nowrap font-extrabold underline decoration-2 underline-offset-4">
            Choose this offer
          </button>
        </div>
      ) : null}
      <div className="grid gap-6 p-6 md:p-10">
        <LeadFields idPrefix={idPrefix} values={values} onChange={handleChange} />
        <div>
          <button type="submit" className={`${btnPrimary} w-full !rounded-lg`}>
            Book counselling
          </button>
          <p className="mt-4 flex items-center gap-2 text-xs text-mute">
            <LockIcon className="h-4 w-4 shrink-0" />
            All fields are required. By submitting, you agree to be contacted about counselling services.
          </p>
        </div>
      </div>
    </form>
  )
}
