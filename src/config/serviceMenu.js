import { SERVICES } from './services.js'

/**
 * One order for the services everywhere (top menu, phone menu, home page cards, footer), grouped by WHAT
 * the service is, never by online/offline: every service is for every family (in person in Nagpur, online
 * across Maharashtra and India). Career DNA Test (/career-test) is one of the services.
 * "Students from Vidarbha" is a page for nearby districts, not a service: it is left out of the menu and the
 * home cards, and listed only in the footer (owner, 22 Dec 2026).
 */
export const CAREER_DNA = {
  slug: 'career-test',
  menu: 'Career DNA Test',
  eyebrow: 'Psychometric test',
  h1: 'Career DNA Test',
  description: 'Psychometric test for students after 10th, 12th or graduation: interest and personality analysis and a career report, explained by a counsellor.',
}

const bySlug = (slug) => (slug === CAREER_DNA.slug ? CAREER_DNA : SERVICES.find((s) => s.slug === slug))

export const SERVICE_GROUPS = [
  [
    'Admissions',
    [
      'mht-cet-counselling-nagpur',
      'josaa-counselling-nagpur',
      'neet-counselling-maharashtra',
      'ayush-counselling-bams-bhms-bums',
      'physiotherapy-bpth-admission-guidance',
      'college-admission-guidance-nagpur',
      'admission-guidance-law-bba-mba-nagpur',
    ],
  ],
  [
    'Career guidance',
    ['career-counselling-after-10th-nagpur', 'career-counselling-after-12th-nagpur', 'career-test', 'dmit-test-nagpur', 'online-career-counselling-maharashtra', 'career-counselling-for-schools'],
  ],
].map(([title, slugs]) => [title, slugs.map(bySlug).filter(Boolean)])

/** Every service in menu order (menu, home cards). */
export const SERVICE_LIST = SERVICE_GROUPS.flatMap(([, items]) => items)

/** The footer list: the services, then the page for students from nearby districts. */
export const FOOTER_SERVICES = [...SERVICE_LIST, bySlug('career-counselling-vidarbha')].filter(Boolean)

/** The one line shown under the Services list. */
export const SERVICE_MODES_NOTE = 'Every service: in person at our Nagpur office, or online across Maharashtra and India. DMIT needs one office visit for the fingerprint scan.'
