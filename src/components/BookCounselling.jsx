import { useState } from 'react'
import { SITE, STATS } from '../config/site'
import { container } from '../config/ui'
import { ChatIcon, GlobeIcon, PhoneIcon, PinIcon, StarIcon, UsersIcon } from './icons'
import { LeadCard } from './LeadCard'

const BASE_SOURCE = 'Book counselling page'

/**
 * Where the visitor came from, for the "Source" column of the leads sheet: e.g.
 * "Book counselling page (google / cpc / neet-dec)" for an ad link with utm_ tags, or "(Google Ads)" / "(Meta ads)"
 * when the ad adds only its click id.
 */
function sourceWithCampaign() {
  if (typeof window === 'undefined') return BASE_SOURCE
  const q = new URLSearchParams(window.location.search)
  const utm = ['utm_source', 'utm_medium', 'utm_campaign'].map((k) => q.get(k)).filter(Boolean)
  if (utm.length) return `${BASE_SOURCE} (${utm.join(' / ')})`
  if (q.get('gclid') || q.get('gbraid') || q.get('wbraid')) return `${BASE_SOURCE} (Google Ads)`
  if (q.get('fbclid')) return `${BASE_SOURCE} (Meta ads)`
  return BASE_SOURCE
}

function Point({ icon: Icon, children }) {
  return (
    <li className="flex gap-4">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-brand text-ink shadow-[0_3px_0_0_#b97f00]">
        <Icon className="h-5 w-5" />
      </span>
      <span className="pt-1.5 leading-snug text-ink">{children}</span>
    </li>
  )
}

/**
 * /book-counselling: the booking form on its own page, looking exactly like the pop-up (same LeadCard).
 * Every "Book counselling" button opens this page, and it is the page to use as the destination of
 * Google and Meta ads. The pop-up does not open by itself here.
 */
export function BookCounselling() {
  const [source] = useState(sourceWithCampaign)
  const students = STATS[0]?.value || '20,000+'

  return (
    <section className="bg-paper-2 py-10 md:py-16">
      <div className={container}>
        <div className="max-w-3xl">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em]">
            <span className="h-1 w-8 bg-brand" aria-hidden />
            Book counselling
          </p>
          <h1 className="mt-3 text-balance font-display text-3xl font-extrabold leading-[1.1] tracking-tight md:text-5xl">Book a career counselling session</h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-soft">
            Fill in the form and WhatsApp opens with your details, so our team can fix a time with you. Sessions are one-to-one, at our office in Sitabuldi, Nagpur, or online.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <LeadCard source={source} idPrefix="book-" />
          </div>

          <aside className="lg:col-span-5">
            <div className="border border-line border-t-8 border-t-brand bg-white p-6 md:p-8">
              <p className="font-display text-xl font-extrabold">Why families choose us</p>
              <ul className="mt-5 space-y-4">
                <Point icon={StarIcon}>
                  Rated <strong>{SITE.googleRating}</strong> on Google by {SITE.googleReviewCount} families
                </Point>
                <Point icon={UsersIcon}>{students} students counselled since 2023</Point>
                <Point icon={PinIcon}>{SITE.addressLine}</Point>
                <Point icon={GlobeIcon}>Online sessions for students anywhere in India</Point>
                <Point icon={ChatIcon}>Sessions in English, Hindi or Marathi</Point>
              </ul>
            </div>

            <div className="mt-6 border border-line bg-white p-6 md:p-8">
              <p className="font-display text-xl font-extrabold">What happens next</p>
              <ol className="mt-4 space-y-3 text-ink-soft">
                {[
                  ['Send the form', 'WhatsApp opens with your details.'],
                  ['We reply', 'We fix a time that suits the student and parents.'],
                  ['Your session', 'A one-to-one conversation and a clear plan for the next step.'],
                ].map(([t, d], i) => (
                  <li key={t} className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand font-display text-sm font-extrabold text-ink">{i + 1}</span>
                    <span>
                      <strong className="text-ink">{t}:</strong> {d}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-6 border border-line bg-white p-6 md:p-8">
              <p className="flex items-center gap-2 font-display text-xl font-extrabold">
                <PhoneIcon className="h-5 w-5" /> Prefer to call?
              </p>
              <p className="mt-3 text-ink-soft">
                <a className="font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4" href={`tel:${SITE.phoneTel}`}>
                  {SITE.phonePretty}
                </a>{' '}
                or{' '}
                <a className="font-semibold text-ink underline decoration-brand decoration-2 underline-offset-4" href={`tel:${SITE.phoneTel2}`}>
                  {SITE.phonePretty2}
                </a>
              </p>
              <p className="mt-2 text-sm text-mute">{SITE.hoursText}</p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
