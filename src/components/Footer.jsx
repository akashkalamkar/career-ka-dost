import { FOOTER_SERVICES } from '../config/serviceMenu'
import { SITE } from '../config/site'
import { container } from '../config/ui'
import { mailtoUrl, onEmailClick } from '../utils/email'
import { Brand } from './Brand'
import { ReviewButton } from './ReviewButton'
import { SocialLinks } from './SocialLinks'
import { VisitCounter } from './VisitCounter'
import { GmailIcon, InstagramColorIcon, PhoneIcon, PinColorIcon, WhatsAppIcon } from './icons'

const link = 'whitespace-nowrap underline-offset-4 transition hover:text-ink hover:underline'
const head = 'text-xs font-bold uppercase tracking-[0.2em] text-brass'
const row = 'group flex items-start gap-3 transition hover:text-ink'
const iconWrap = 'flex h-9 w-9 shrink-0 items-center justify-center bg-white text-brass shadow-sm transition group-hover:bg-brand group-hover:text-ink'

const EXPLORE = [
  { label: 'Career counselling in Nagpur', href: '/career-counselling-in-nagpur' },
  { label: 'About us', href: '/about' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Results & testimonials', href: '/results' },
  { label: 'Resources', href: '/resources' },
  { label: 'Blog', href: '/blog' },
  { label: 'Stream quiz', href: '/stream-quiz' },
  { label: 'NEET documents checklist', href: '/neet-counselling-documents-maharashtra' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
]

const LEGAL = [
  { label: 'Refund Policy', href: '/refund-policy' },
  { label: 'Terms and Conditions', href: '/terms' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Sitemap', href: '/sitemap' },
]

function Row({ icon: Icon, iconClass = '', href, external, onClick, children }) {
  return (
    <li>
      <a className={row} href={href} onClick={onClick} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        <span className={iconWrap}>
          <Icon className={`h-[20px] w-[20px] ${iconClass}`} />
        </span>
        <span className="pt-1.5 leading-snug">{children}</span>
      </a>
    </li>
  )
}

export function Footer() {
  return (
    <footer className="bg-paper-2 font-bold text-ink print:hidden">
      <div className="h-1.5 bg-brand" aria-hidden />
      <div className={`${container} grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12`}>
        <div className="lg:col-span-3">
          <Brand size="lg" showTagline={false} />
          <p className="mt-5 font-display text-lg font-bold uppercase tracking-wide text-ink">{SITE.tagline}</p>
          <p className="mt-3 max-w-sm text-sm font-bold leading-relaxed">
            Career guidance, counselling and admissions support for students and parents.
          </p>
          <SocialLinks className="mt-6" />
          <ReviewButton className="mt-6" />
        </div>

        <div className="lg:col-span-3">
          <p className={head}>Explore</p>
          <ul className="mt-5 space-y-3 text-sm">
            {EXPLORE.map((l) => (
              <li key={l.href}>
                <a className={link} href={l.href}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <p className={head}>Contact</p>
          <p className="mt-5 text-sm font-extrabold leading-snug text-ink">
            {SITE.name}
            <span className="block text-xs font-semibold text-ink-soft">Career Counselling, Nagpur</span>
          </p>
          <ul className="mt-4 space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <span className={iconWrap}>
                <PhoneIcon className="h-[20px] w-[20px] text-[#1b9e57]" />
              </span>
              <span className="pt-1.5 leading-snug">
                <a className={link} href={`tel:${SITE.phoneTel}`}>
                  {SITE.phonePretty}
                </a>
                <span className="mt-1 block text-xs font-semibold text-ink-soft">
                  Alternate number:{' '}
                  <a className={link} href={`tel:${SITE.phoneTel2}`}>
                    {SITE.phonePretty2}
                  </a>
                </span>
              </span>
            </li>
            <Row icon={WhatsAppIcon} iconClass="text-[#25d366]" href={`https://wa.me/${SITE.whatsappE164}?text=${encodeURIComponent(`Hi ${SITE.name}, I saw your website and want guidance for career counselling.`)}`} external>
              Chat on WhatsApp
            </Row>
            <Row icon={GmailIcon} href={mailtoUrl()} onClick={onEmailClick}>
              {SITE.email}
            </Row>
            <Row icon={InstagramColorIcon} href={SITE.instagramUrl} external>
              @careerkadost
            </Row>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <p className={head}>Visit</p>
          <ul className="mt-5 space-y-4 text-sm">
            <Row icon={PinColorIcon} href={SITE.mapsUrl} external>
              {SITE.addressLine}
            </Row>
            <li className="pl-12 text-sm font-semibold text-ink-soft">{SITE.hoursText}</li>
            <li className="pl-12 text-sm text-ink-soft">Online sessions for students anywhere in Maharashtra and India.</li>
          </ul>
          <div className="group relative mt-6 overflow-hidden border border-line">
            <iframe
              title={`${SITE.name} on Google Maps`}
              src={SITE.mapEmbedUrl}
              loading="lazy"
              tabIndex={-1}
              referrerPolicy="no-referrer-when-downgrade"
              className="pointer-events-none block h-40 w-full border-0"
            />
            {/* Covers the map so one tap opens Google Maps (the Maps app on phones). */}
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open in Google Maps: Career Ka Dost"
              className="absolute inset-0 flex items-end justify-end bg-brand/0 p-3 transition group-hover:bg-brand/20"
            >
              <span className="bg-brand px-3 py-1.5 text-xs font-bold text-ink shadow">Open in Google Maps</span>
            </a>
          </div>
        </div>

        {/* Services: their own full-width row, split into equal columns (1 on phones, 2 on tablets, 3 on computers). */}
        <div className="border-t border-line pt-10 md:col-span-2 lg:col-span-12">
          <p className={head}>Services</p>
          <ul className="mt-5 gap-x-10 text-sm sm:columns-2 lg:columns-3">
            {FOOTER_SERVICES.map((sv) => (
              <li key={sv.slug} className="mb-3 break-inside-avoid">
                <a className="underline-offset-4 transition hover:text-ink hover:underline" href={`/${sv.slug}`}>
                  {sv.menu}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className={`${container} flex flex-col gap-4 pb-24 pt-6 text-xs font-bold text-ink-soft md:flex-row md:items-center md:justify-between md:pb-6`}>
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-6">
            <p>
              &copy; {SITE.copyrightYear} {SITE.fullName}. All rights reserved.
            </p>
            <VisitCounter />
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {LEGAL.map((l) => (
              <li key={l.href}>
                <a className="underline-offset-4 transition hover:text-ink hover:underline" href={l.href}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
