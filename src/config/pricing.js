/**
 * Services and pricing, shown on the Pricing page.
 *
 * HOW TO ADD A PRICE: set `price` to a string such as '₹1,500' (and `unit` such as 'per session').
 * To show an offer, also set `originalPrice` (e.g. '₹1,000'): it appears crossed out before `price`.
 * For a service with no fixed price, leave `price` empty and set `priceText` (shown instead, with a
 * "Get a quote" button). With neither, the card shows "Price on request", so no wrong number is published.
 * Service names and details come from the Career Ka Dost brochure.
 */
export const PRICING_CATEGORIES = [
  {
    id: 'plan',
    title: 'Career planning',
    blurb: 'For students deciding a stream, a course or a long-term path.',
    plans: [
      {
        name: 'Future Blueprint Session',
        for: 'Class 9 to 12 students and parents',
        text: 'A one-on-one strategic session to plan your future, set goals and map the right career path.',
        includes: ['One-on-one strategic session', 'Goal setting', 'A clear career path map'],
        more: [['After 10th: choosing a stream', '/career-counselling-after-10th-nagpur'], ['After 12th: choosing a course', '/career-counselling-after-12th-nagpur']],
        originalPrice: '₹1,000',
        price: '₹214',
        unit: 'per session',
      },
      {
        name: 'DMIT',
        note: '(Test & Report Counselling)',
        for: 'Students and parents who want a structured starting point for a conversation',
        text: 'A DMIT report explained by a counsellor, as one starting point for a conversation about strengths, interests and options.',
        includes: ['DMIT assessment report (20+ pages)', 'Expert counselling on the report', 'Separate parent guidance session', 'Next steps based on interests, marks and goals'],
        originalPrice: '₹4,000',
        price: '₹2,000',
        unit: 'per student',
      },
      {
        // Price from the Google Business Profile product "Career DNA Test" (22 Dec 2026). Keep the two the same.
        name: 'Career DNA Test',
        note: '(Psychometric Test)',
        for: 'Students after 10th, 12th or graduation',
        text: 'An online psychometric test with interest and personality analysis, and a career report explained by a counsellor.',
        includes: ['Interest analysis', 'Personality analysis', 'Career recommendation report and roadmap', 'Counsellor explains the report'],
        more: [['About the Career DNA Test', '/career-test']],
        originalPrice: '₹499',
        price: '₹214',
        unit: 'per student',
      },
    ],
  },
  {
    id: 'admission',
    title: 'Admission counselling',
    blurb: 'Step-by-step help through counselling rounds and seat allotment.',
    plans: [
      {
        name: 'Engineering Counselling',
        tag: 'JoSAA and MHT CET',
        for: 'JEE and CET students',
        text: 'Guidance for engineering admission through JoSAA and MHT CET.',
        includes: ['JoSAA guidance', 'MHT CET counselling guidance', 'Branch and college shortlisting'],
        more: [['MHT CET counselling', '/mht-cet-counselling-nagpur'], ['JoSAA counselling (IIT, NIT, IIIT)', '/josaa-counselling-nagpur']],
        originalPrice: '₹25,000',
        price: '₹15,000',
        unit: 'per student',
      },
      {
        name: 'Medical Counselling',
        tag: 'MCC and state CET',
        for: 'NEET students',
        text: 'Guidance for medical admission through MCC and state CET.',
        more: [['NEET counselling', '/neet-counselling-maharashtra'], ['AYUSH: BAMS, BHMS, BUMS', '/ayush-counselling-bams-bhms-bums'], ['Physiotherapy & allied health', '/physiotherapy-bpth-admission-guidance']],
        includes: ['MCC counselling guidance', 'State CET counselling guidance', 'College and quota shortlisting'],
        originalPrice: '₹25,000',
        price: '₹15,000',
        unit: 'per student',
      },
      {
        name: 'Admission Guidance',
        tag: 'Law, BBA, MBA, B.Sc, BCA',
        for: 'Students applying beyond engineering and medical',
        text: 'Complete admission support for Law, BBA, MBA, B.Sc and BCA courses.',
        includes: ['Law, BBA, MBA', 'B.Sc and BCA', 'End-to-end admission support', 'Smart Admission Program (SAP): first counselling discussion complimentary'],
        more: [['College admission guidance (SAP)', '/college-admission-guidance-nagpur'], ['Law, BBA, MBA, B.Sc, BCA', '/admission-guidance-law-bba-mba-nagpur']],
        price: '',
        priceText: 'Price depends on course, college and admission quota',
        unit: 'per student',
      },
    ],
  },
  {
    id: 'schools',
    title: 'For schools',
    blurb: 'Awareness sessions that help whole classes make better decisions.',
    plans: [
      {
        name: 'School Awareness Sessions',
        for: 'Schools and institutions',
        text: 'Career awareness and future-decision sessions for schools.',
        includes: ['Career awareness session', 'Future-decision guidance', 'Held at your school'],
        price: '',
        priceText: 'Price depends on the school, number of students and sessions',
        unit: 'per session',
      },
    ],
  },
]

/** "Which service is right for me?" helper on the Pricing page. */
export const SERVICE_FINDER = [
  {
    id: 'c10',
    label: 'Class 9 or 10 student',
    hint: 'Choosing a stream',
    picks: ['Future Blueprint Session', 'DMIT (Test & Report Counselling)'],
  },
  {
    id: 'c12',
    label: 'Class 11 or 12, NEET or JEE',
    hint: 'Choosing a course or heading to counselling rounds',
    picks: ['Engineering Counselling', 'Medical Counselling', 'DMIT (Test & Report Counselling)'],
  },
  {
    id: 'other',
    label: 'Law, BBA, MBA, B.Sc, BCA',
    hint: 'Applying to other courses',
    picks: ['Admission Guidance (SAP: first discussion complimentary)', 'DMIT (Test & Report Counselling)', 'Future Blueprint Session'],
  },
  {
    id: 'school',
    label: 'School or institution',
    hint: 'For a whole class or batch',
    picks: ['School Awareness Sessions', 'DMIT (Test & Report Counselling)'],
  },
  {
    id: 'unsure',
    label: 'Not sure yet',
    hint: 'Start with the basics',
    picks: ['Future Blueprint Session', 'Admission Guidance (SAP: first discussion complimentary)', 'DMIT (Test & Report Counselling)'],
  },
]
