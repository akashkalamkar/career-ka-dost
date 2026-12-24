/**
 * Students shown in the "CAP Round 1 achievers" section on the Results page.
 * `photo`: transparent PNG or WebP in `public/images/achievers/` (a head-and-shoulders cutout). WebP is much smaller.
 * `width` / `height` (optional): the photo's size in pixels, so the page does not jump while it loads.
 * College names are shown exactly as supplied on the congratulation poster.
 * `fill` (optional): a normal photo with its background; it fills the photo area instead of standing in it.
 * `final` (optional): where the student finally took admission, if it changed in a later round ({ college, round }).
 */
export const ACHIEVERS_ROUND = 'CAP Round 1'

export const ACHIEVERS = [
  {
    name: 'Sarvashree Rajesh Shinkar',
    college: 'Government Ayurvedic College, Nanded',
    // Owner (24 Dec 2026): final admission was in CAP Round 2.
    final: { college: 'Government Ayurvedic College, Nagpur', round: 'CAP Round 2' },
    photo: '/images/achievers/sarvashree-shinkar-final.webp',
    // A normal photo (with its background), not a cut-out: it fills the photo area of the card.
    fill: true,
    width: 480,
    height: 600,
  },
  {
    name: 'Falguni Dilip Lepse',
    college: 'Smt. Shalinitai Meghe Ayurved Medical College & Hospital Research Centre at Bhilewada, Bhandara',
    photo: '/images/achievers/falguni-lepse.webp',
    width: 283,
    height: 408,
  },
  {
    name: 'Jay Hemraj Chandankhede',
    college: 'Shivpriya Ayurvedic College Hospital and Research Center, Ketapar, Kalameshwar, Nagpur',
    photo: '/images/achievers/jay-chandankhede.webp',
    width: 338,
    height: 390,
  },
  {
    name: 'Tejal Bablu Dhoke',
    college: 'Anand HMC, Vaijapur, Aurangabad',
    photo: '/images/achievers/tejal-dhoke.webp',
    width: 244,
    height: 393,
  },
  {
    name: 'Rucha Kishor Kadu',
    college: 'Indutai Gaikwad AC Dhuti, Nagpur',
    photo: '/images/achievers/rucha-kadu.webp',
    width: 246,
    height: 344,
  },
  {
    name: 'Krishna Shailendra Moglewar',
    college: 'Matoshree Asarabai Darade Homoeopathy Mahavidyalay, Yeola, Nashik',
    photo: '/images/achievers/krishna-moglewar.webp',
    width: 298,
    height: 346,
  },
]
