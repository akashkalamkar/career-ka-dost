import { PRICING_CATEGORIES } from '../config/pricing'
import { offerServiceText, useOfferActive, withOffer } from '../config/offer'
import { SERVICES } from '../config/services'
import { CAREER_DNA, SERVICE_MODES_NOTE } from '../config/serviceMenu'
import { btnPrimary, container } from '../config/ui'
import { openLeadForm } from '../utils/leadForm'
import { SectionHeading } from './SectionHeading'
import { ArrowIcon } from './icons'
import { OfferIcon } from './OfferIcon'

/**
 * The Services page (/services), opened by "Services" in the menu (owner, 24 Dec 2026): services grouped by
 * class, After 10th first, then After 12th, each block with its price and a "Book counselling" button.
 * Prices come from config/pricing.js (the same as the Pricing page); a dated offer (config/offer.js) shows by itself.
 */
const PLANS = PRICING_CATEGORIES.flatMap((c) => c.plans)
const planFor = (name) => PLANS.find((p) => p.name === name)

// [service slug, plan name, short line, optional price line instead of the plan's price]
const GROUPS = [
  {
    id: 'after-10th',
    title: 'After 10th',
    blurb: 'For Class 9 and 10 students and parents choosing a stream.',
    items: [
      ['career-counselling-after-10th-nagpur', 'Future Blueprint Session', 'Choose Science, Commerce or Arts with an aptitude check and a one-to-one session.'],
      ['career-test', 'Career DNA Test', 'Online psychometric test: interests and personality, with the report explained by a counsellor.'],
      ['dmit-test-nagpur', 'DMIT', 'DMIT report explained by a counsellor, as one starting point for a conversation about strengths.'],
      ['online-career-counselling-maharashtra', 'Future Blueprint Session', 'One-to-one career counselling by video call, from anywhere in Maharashtra or India.'],
      ['career-counselling-for-schools', 'School Awareness Sessions', 'Career awareness sessions and seminars held at your school.'],
    ],
  },
  {
    id: 'after-12th',
    title: 'After 12th',
    blurb: 'For Class 11 and 12 students, entrance exams, counselling rounds and college admission.',
    items: [
      ['career-counselling-after-12th-nagpur', 'Future Blueprint Session', 'Choose the right course and college after 12th, with a clear plan and backups.'],
      ['dmit-test-nagpur', 'DMIT', 'DMIT report explained by a counsellor, as one input when choosing a course.'],
      ['neet-counselling-maharashtra', 'Medical Counselling', 'NEET counselling: state quota and All India Quota, choice filling and documents.'],
      ['josaa-counselling-nagpur', 'Engineering Counselling', 'JEE and JoSAA counselling for IIT, NIT and IIIT: choice filling, freeze, float, slide.'],
      ['mht-cet-counselling-nagpur', 'Engineering Counselling', 'MHT CET CAP rounds for engineering and pharmacy: college list and option form.'],
      ['ayush-counselling-bams-bhms-bums', 'Medical Counselling', 'BAMS, BHMS and BUMS admission counselling through NEET and AYUSH rounds.'],
      ['physiotherapy-bpth-admission-guidance', 'Medical Counselling', 'Physiotherapy (BPTh) and allied health admission guidance.'],
      ['college-admission-guidance-nagpur', 'Admission Guidance', 'CKD Smart Admission Program (SAP): college shortlisting in Mumbai, Pune and Nagpur, with a backup plan.', 'First counselling discussion is complimentary'],
      ['admission-guidance-law-bba-mba-nagpur', 'Admission Guidance', 'Admission guidance for Law, BBA, MBA, B.Sc and BCA courses.'],
    ],
  },
]

function nameFor(slug) {
  if (slug === CAREER_DNA.slug) return CAREER_DNA.menu
  const s = SERVICES.find((x) => x.slug === slug)
  return s ? s.menu.charAt(0).toUpperCase() + s.menu.slice(1) : slug
}

function ServiceBlock({ slug, planName, line, priceLine, group }) {
  const offer = useOfferActive()
  const plan = withOffer(planFor(planName), offer)
  const name = nameFor(slug)
  const hasPrice = Boolean(plan && plan.price) && !priceLine

  function book() {
    if (plan && plan.offer && !priceLine) return openLeadForm({ service: offerServiceText(plan.offer), source: `${plan.offer.source} (Services page)` })
    openLeadForm({ service: hasPrice ? `${name} (${plan.price})` : name, source: `Services page (${group})` })
  }

  // The whole card opens the service page (owner, 29 Dec 2026): the "Details" link is stretched over the card; "Book counselling" sits above it.
  return (
    <article className="relative flex cursor-pointer flex-col border border-line border-t-4 border-t-brand bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-lg sm:p-6">
      {plan && plan.offer && !priceLine ? (
        <p className="-mx-5 -mt-5 mb-4 bg-brand px-5 py-2 text-sm font-extrabold sm:-mx-6 sm:-mt-6 sm:px-6">
          <OfferIcon offer={plan.offer} />{' '}
          {plan.offer.title}: {plan.offer.price ? '' : `${plan.offer.deal}, `}till {plan.offer.endText}
        </p>
      ) : null}
      <h3 className="font-display text-xl font-extrabold leading-tight">{name}</h3>
      <p className="mt-2 flex-1 text-base leading-relaxed text-ink-soft">{line}</p>
      <div className="mt-4 border-t border-line pt-4">
        {hasPrice ? (
          <p className="font-display text-2xl font-extrabold">
            {plan.originalPrice ? (
              <>
                <span className="sr-only">Original price </span>
                <s className="mr-2 text-lg font-bold text-mute decoration-[#a40000] decoration-2">{plan.originalPrice}</s>
                <span className="sr-only">Price </span>
              </>
            ) : null}
            {plan.price}
            <span className="ml-2 text-sm font-semibold text-mute">{plan.unit}</span>
          </p>
        ) : (
          <p className="font-display text-lg font-extrabold leading-snug">{priceLine || (plan && plan.priceText) || 'Price on request'}</p>
        )}
      </div>
      <button type="button" onClick={book} className={`${btnPrimary} relative z-10 mt-4 w-full`}>
        Book counselling
        <ArrowIcon className="h-4 w-4" />
      </button>
      <a href={`/${slug}`} className="mt-3 block py-1 text-center text-sm font-bold underline decoration-brand decoration-2 underline-offset-4 after:absolute after:inset-0 after:content-['']">
        Details
      </a>
    </article>
  )
}

export function ServicesPage() {
  return (
    <section className="py-12 md:py-20">
      <div className={container}>
        <SectionHeading
          as="h1"
          eyebrow="Our services"
          title="Career counselling services and fees"
          subtitle="Choose by class: services for students after 10th first, then after 12th. Every price is confirmed with you before you pay."
        />
        <nav aria-label="Jump to" className="mt-6 flex flex-wrap gap-3">
          {GROUPS.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="rounded-full border-2 border-brand-deep bg-white px-4 py-2 text-sm font-bold hover:bg-brand">
              {g.title}
            </a>
          ))}
        </nav>
        {GROUPS.map((g) => (
          <div key={g.id} id={g.id} className="mt-12 scroll-mt-24">
            <h2 className="font-display text-3xl font-extrabold md:text-4xl">
              <span className="mr-3 inline-block h-2 w-10 bg-brand align-middle" aria-hidden />
              {g.title}
            </h2>
            <p className="mt-2 text-ink-soft">{g.blurb}</p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {g.items.map(([slug, planName, line, priceLine]) => (
                <ServiceBlock key={`${g.id}-${slug}`} slug={slug} planName={planName} line={line} priceLine={priceLine} group={g.title} />
              ))}
            </div>
          </div>
        ))}
        <p className="mt-10 border-t border-line pt-5 text-sm text-ink-soft">{SERVICE_MODES_NOTE}</p>
        <p className="mt-2 text-sm">
          <a href="/pricing" className="font-bold underline decoration-brand decoration-2 underline-offset-4">
            See full details of what each service includes
          </a>
        </p>
      </div>
    </section>
  )
}
