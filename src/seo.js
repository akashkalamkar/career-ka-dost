import { POSTS } from './config/blog.js'
import { FAQS } from './config/faq.js'
import { SERVICES } from './config/services.js'
import { HUB } from './config/hub.js'
import { NEET_DOCUMENTS } from './config/checklists.js'
import { FOUNDER } from './config/site.js'

/**
 * What Google sees for each page: title, description, main address and structured data. Used in two
 * places: the browser updates the page head when the visitor moves between pages (App.jsx), and the build
 * writes it into a ready-made HTML file for every page (scripts/prerender.js), so search engines read it
 * without running any code. Plain JavaScript (no JSX) so vite.config.js can import it too.
 */

export const SITE_URL = 'https://www.careerkadost.com'
export const SITE_TITLE = 'Career Counselling in Nagpur | Career Ka Dost'
const SITE_DESCRIPTION =
  'Career counselling and college admission guidance in Sitabuldi, Nagpur: after 10th & 12th, NEET, JoSAA, DMIT. English, Hindi, Marathi. In person or online.'

/** The public pages (the staff portal is left out on purpose). */
export const PAGES = {
  '/': { title: null, description: SITE_DESCRIPTION },
  '/career-counselling-in-nagpur': { title: 'Career counselling in Nagpur', fullTitle: HUB.title, description: HUB.description },
  '/about': {
    title: 'About us',
    fullTitle: 'About Bharat Rai – Career Counsellor in Nagpur',
    description: 'Meet Bharat Rai, founder of Career Ka Dost (since 2023): honest one-to-one career and admission counselling in Nagpur and online, in English, Hindi and Marathi.',
  },
  '/services': {
    title: 'Services',
    fullTitle: 'Services After 10th & 12th: Fees | Career Ka Dost',
    description: 'Career counselling services by class: after 10th (stream choice, Career DNA, DMIT) and after 12th (NEET, JEE, MHT CET, admissions), with fees and booking.',
  },
  '/pricing': {
    title: 'Services & pricing',
    fullTitle: 'Career Counselling Services & Fees | Career Ka Dost',
    description: 'Career counselling services and fees: Future Blueprint session, DMIT, engineering (JoSAA, MHT CET) and medical counselling, admission guidance, school sessions.',
  },
  '/career-test': {
    title: 'Career DNA Test',
    fullTitle: 'Career DNA Test: Psychometric Test for Students in Nagpur',
    description: 'Career DNA Test: psychometric test for students after 10th, 12th or graduation. Interest and personality analysis, career report, counsellor in Nagpur.',
  },
  '/results': {
    title: 'Results & testimonials',
    fullTitle: 'Results & Student Testimonials | Career Ka Dost',
    description: 'Students counselled, achievers admitted through CAP rounds and what students and parents say about Career Ka Dost career counselling in Nagpur.',
  },
  '/resources': {
    title: 'Resources',
    fullTitle: 'Sample Papers & Practice PDFs | Career Ka Dost',
    description: 'Sample papers and practice PDFs for Class 9, 10, 11 and 12 students. Download, print or solve on screen - from Career Ka Dost, Nagpur.',
  },
  '/blog': {
    title: 'Blog',
    fullTitle: 'Career Guidance Blog: NEET, MHT CET & More | Career Ka Dost',
    description: 'Guides on career options, MHT CET and NEET counselling in Maharashtra, choosing a stream and a college - for students and parents, from Career Ka Dost.',
  },
  '/faq': {
    title: 'FAQ',
    fullTitle: 'Career Counselling FAQs – Fees, DMIT, NEET | Career Ka Dost',
    description: 'Answers to common questions about career counselling, DMIT, NEET, JEE and MHT CET counselling, fees and booking a session with Career Ka Dost, Nagpur.',
  },
  '/contact': {
    title: 'Contact',
    fullTitle: 'Career Ka Dost, Sitabuldi Nagpur: Address and Map',
    description: 'Career Ka Dost | Career Counselling, 2nd Floor, Buty Chambers, Opposite Fortune Mall, Sitabuldi, Nagpur 440012. Mon-Sat 10 am-6 pm. Call or WhatsApp.',
  },
  '/book-counselling': {
    title: 'Book a session',
    fullTitle: 'Book a Counselling Session | Career Ka Dost, Nagpur',
    description: 'Book a one-to-one career counselling session: fill a short form and we reply on WhatsApp. At our Sitabuldi, Nagpur office or online. Rated 4.9 on Google.',
  },
  '/stream-quiz': {
    title: 'Stream quiz',
    fullTitle: 'Which Stream After 10th? 3-Minute Quiz | Career Ka Dost',
    description: 'A 3-minute quiz for Class 9 and 10 students: 12 everyday questions to find whether Science (PCM or PCB), Commerce or Arts suits you best.',
  },
  '/neet-counselling-documents-maharashtra': {
    title: 'NEET documents checklist',
    fullTitle: 'Documents Required for NEET Counselling 2026 – Maharashtra',
    description: 'Checklist of documents for NEET UG 2026 Maharashtra state quota counselling (MBBS, BDS, BAMS, BHMS, BPTh) from the State CET Cell. Tick, print, share.',
  },
  '/sitemap': {
    title: 'Sitemap',
    fullTitle: 'Sitemap – All Pages | Career Ka Dost',
    description: 'Every page on the Career Ka Dost website in one list: services, guides, tools, blog articles, fees and contact details.',
  },
  '/refund-policy': { title: 'Refund policy', description: 'Refund and cancellation policy for Career Ka Dost counselling sessions and services: when you can cancel, reschedule or get a refund, in plain language.' },
  '/terms': { title: 'Terms and conditions', description: 'Terms and conditions for using the Career Ka Dost website and booking our counselling services, including what we provide and your responsibilities.' },
  '/privacy': { title: 'Privacy policy', description: 'How Career Ka Dost collects, uses and protects the personal information you share on this website, including forms, WhatsApp, analytics and your choices.' },
  // Service pages (src/config/services.js) use their own full title, without the ' | Career Ka Dost' ending.
  ...Object.fromEntries(SERVICES.map((sv) => [`/${sv.slug}`, { title: sv.menu, fullTitle: sv.title, description: sv.description }])),
}

/**
 * The breadcrumb trail of a page: [[name, path], ...] from Home down to the page itself (none for the home
 * page or an unknown address). Used by the visible breadcrumbs (Breadcrumbs.jsx) and the BreadcrumbList data
 * for Google, so both always say the same.
 */
export function crumbTrail(path) {
  const post = path.startsWith('/blog/') ? POSTS.find((p) => path === `/blog/${p.slug}`) : null
  if (post) return [['Home', '/'], ['Blog', '/blog'], [post.seoTitle || post.title, path]]
  if (path === '/' || !(path in PAGES)) return []
  const service = SERVICES.find((sv) => path === `/${sv.slug}`)
  if (service) return [['Home', '/'], ['Services', '/services'], [service.menu, path]]
  if (path === '/neet-counselling-documents-maharashtra') return [['Home', '/'], ['NEET counselling', '/neet-counselling-maharashtra'], ['Documents checklist', path]]
  return [['Home', '/'], [PAGES[path].title, path]]
}

const BUSINESS_ID = `${SITE_URL}/#business`
const crumb = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE_URL}${path}` })),
})

/**
 * Everything for the page at `path`. Unknown addresses get the home page's details (that is what the
 * site shows for them). `jsonLd` is the extra structured data for this page; the business details are
 * on every page already (index.html).
 */
export function pageMeta(path) {
  const post = path.startsWith('/blog/') ? POSTS.find((p) => path === `/blog/${p.slug}`) : null
  if (post) {
    const url = `${SITE_URL}/blog/${post.slug}`
    return {
      // A shorter `seoTitle` (blog.js) is used for Google when the article title is long; ~60 characters show in results.
      title: `${post.seoTitle || post.title} | Career Ka Dost`.length <= 60 ? `${post.seoTitle || post.title} | Career Ka Dost` : post.seoTitle || post.title,
      // A `seoDescription` (blog.js), when set, is the text shown under the title in Google; the excerpt stays on the blog cards.
      description: post.seoDescription || post.excerpt,
      url,
      type: 'article',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          dateModified: post.updated || post.date,
          inLanguage: 'en-GB',
          url,
          mainEntityOfPage: url,
          image: `${SITE_URL}/images/share.jpg`,
          articleSection: post.category,
          author: { '@type': 'Person', name: 'Bharat Rai', url: `${SITE_URL}/about` },
          publisher: { '@id': BUSINESS_ID, '@type': 'Organization', name: 'Career Ka Dost', logo: { '@type': 'ImageObject', url: `${SITE_URL}/images/logo.png` } },
        },
        crumb(crumbTrail(path)),
      ],
    }
  }
  const key = path in PAGES ? path : '/'
  const page = PAGES[key]
  return {
    title: page.fullTitle || (page.title ? `${page.title} | Career Ka Dost` : SITE_TITLE),
    description: page.description,
    url: `${SITE_URL}${key}`,
    type: 'website',
    jsonLd: key === '/' ? [] : [crumb(crumbTrail(key)), ...extraJsonLd(key)],
  }
}

/** Question-and-answer data for Google and AI answers. */
const faqPage = (pairs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  // [words](/page) links in answers are shown as plain words to Google.
  mainEntity: pairs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/\[([^\]]+)\]\([^)\s]+\)/g, '$1') } })),
})

/** Extra structured data for some pages: the founder on About, questions and answers on FAQ and service pages. */
function extraJsonLd(key) {
  if (key === '/about') {
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Person',
        '@id': `${SITE_URL}/about#founder`,
        name: FOUNDER.name,
        jobTitle: FOUNDER.role,
        description: FOUNDER.summary,
        image: `${SITE_URL}${FOUNDER.photo}`,
        url: `${SITE_URL}/about`,
        worksFor: { '@id': BUSINESS_ID, '@type': 'Organization', name: 'Career Ka Dost' },
        alumniOf: { '@type': 'EducationalOrganization', name: 'Symbiosis, Pune' },
        knowsAbout: ['Career counselling', 'Admission counselling', 'NEET counselling', 'MHT CET counselling', 'JEE and JoSAA counselling', 'DMIT', 'Psychometric assessment'],
        knowsLanguage: ['en', 'hi', 'mr'],
      },
    ]
  }
  if (key === '/faq') return [faqPage(FAQS.map((f) => [f.q, f.a]))]
  if (key === '/career-test') {
    // The Career DNA Test, as named on the Google Business Profile (Products).
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Career DNA Test: Psychometric Test for Students',
        serviceType: 'Psychometric test',
        description: 'A psychometric test for students after 10th, 12th and graduation: interest analysis, personality analysis, a detailed career recommendation report and a future roadmap, explained by a career counsellor to the student and parents.',
        provider: { '@id': BUSINESS_ID, '@type': 'LocalBusiness', name: 'Career Ka Dost | Career Counselling' },
        areaServed: [{ '@type': 'City', name: 'Nagpur' }, { '@type': 'State', name: 'Maharashtra' }, { '@type': 'Country', name: 'India' }],
        url: `${SITE_URL}/career-test`,
      },
    ]
  }
  if (key === '/career-counselling-in-nagpur') {
    return [
      faqPage(HUB.faqs),
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        serviceType: 'Career counselling',
        name: 'Career counselling in Nagpur',
        description: HUB.description,
        provider: { '@id': BUSINESS_ID, '@type': 'LocalBusiness', name: 'Career Ka Dost | Career Counselling' },
        areaServed: [{ '@type': 'City', name: 'Nagpur' }, { '@type': 'State', name: 'Maharashtra' }, { '@type': 'Country', name: 'India' }],
        url: `${SITE_URL}/career-counselling-in-nagpur`,
      },
    ]
  }
  if (key === `/${NEET_DOCUMENTS.slug}`) return [faqPage(NEET_DOCUMENTS.faqs)]
  const service = SERVICES.find((sv) => key === `/${sv.slug}`)
  if (!service) return []
  // The service as it is named and described on the Google Business Profile (services.js `gbp`).
  const [gbpName, gbpText] = service.gbp || [service.h1, service.description]
  return [
    faqPage(service.faqs),
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: gbpName,
      serviceType: gbpName,
      description: gbpText,
      provider: { '@id': BUSINESS_ID, '@type': 'LocalBusiness', name: 'Career Ka Dost | Career Counselling' },
      // In person in Nagpur (schools: at the school, anywhere), online across Maharashtra and India (owner, 22 Dec 2026).
      areaServed: service.slug === 'online-career-counselling-maharashtra' ? { '@type': 'Country', name: 'India' } : [{ '@type': 'City', name: 'Nagpur' }, { '@type': 'State', name: 'Maharashtra' }, { '@type': 'Country', name: 'India' }],
      availableChannel: { '@type': 'ServiceChannel', serviceLocation: { '@id': BUSINESS_ID }, availableLanguage: ['English', 'Hindi', 'Marathi'] },
      url: `${SITE_URL}/${service.slug}`,
    },
  ]
}

/** Every address that gets its own ready-made page and a place in the sitemap. */
export function allPaths() {
  return [...Object.keys(PAGES), ...POSTS.map((p) => `/blog/${p.slug}`)]
}
