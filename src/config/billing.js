/**
 * Bill generator: service price list and invoice footer details. No GST - Career Ka Dost is not
 * GST-registered, so bills show a plain total (services minus any discount), nothing else.
 *
 * HOW TO EDIT PRICES: change the `price` number below (in rupees, no commas, no symbol) for any service.
 * HOW TO ADD A SERVICE: copy a line and give it a new `id` (lowercase, no spaces) and `name`.
 * These prices are only used on printed bills - they are separate from the public Pricing page, which
 * intentionally shows no numbers yet.
 */
export const SERVICES = [
  // Exactly the service cards on the Services page (/services), with the same names and normal prices
  // (owner, 31 Dec 2026). DMIT is on both the After 10th and After 12th lists, so it is here once.
  // A dated offer price is not used here: give it with the discount box on the bill.
  // After 10th
  { id: 'after-10th', name: 'Career counselling after 10th', price: 214 },
  { id: 'career-dna', name: 'Career DNA Test', price: 214 },
  { id: 'dmit', name: 'DMIT test', price: 2000 },
  { id: 'online-counselling', name: 'Online career counselling', price: 214 },
  { id: 'school-session', name: 'Career counselling for schools', price: null }, // price depends on the school
  // After 12th
  { id: 'after-12th', name: 'Career counselling after 12th', price: 214 },
  { id: 'neet-counselling', name: 'NEET counselling', price: 15000 },
  { id: 'josaa-counselling', name: 'JoSAA counselling (JEE)', price: 15000 },
  { id: 'mht-cet-counselling', name: 'MHT CET counselling', price: 15000 },
  { id: 'ayush-counselling', name: 'AYUSH counselling (BAMS, BHMS, BUMS)', price: 15000 },
  { id: 'physiotherapy', name: 'Physiotherapy & allied health', price: 15000 },
  { id: 'college-admission-sap', name: 'College admission guidance (SAP)', price: null }, // first discussion complimentary
  { id: 'admission-guidance', name: 'Law, BBA, MBA admission guidance', price: null }, // depends on course, college, quota
]

/** Shown on the printed invoice footer. */
export const INVOICE = {
  prefix: 'CKD',
  // Signature: left BLANK on purpose (21 Dec 2026 - the old picture was not the owner's signature). When the real
  // one is ready, put it in public/images/ (e.g. signature.png) and write '/images/signature.png' here.
  signatureUrl: '',
  signatureName: 'Bharat Rai',
  signatureRole: 'Founder, Career Ka Dost',
  footerNote: 'Thank you for choosing Career Ka Dost. This is a computer-generated receipt.',
  // QR code printed on every bill; it opens https://www.careerkadost.com/ (made once, checked by scanning).
  websiteQrUrl: '/images/website-qr.png',
  websiteLabel: 'www.careerkadost.com',
}

export const PAYMENT_MODES = ['Cash', 'UPI', 'Card', 'Bank transfer']
