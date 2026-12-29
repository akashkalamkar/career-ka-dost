/**
 * Students shown in the "CAP Round 1 achievers" section on the Results page.
 * `photo` (optional; without it the card shows the student's initials): transparent PNG or WebP in `public/images/achievers/` (a head-and-shoulders cutout). WebP is much smaller.
 * `width` / `height` (optional): the photo's size in pixels, so the page does not jump while it loads.
 * College names are shown exactly as supplied on the congratulation poster.
 * `fill` (optional): a normal photo with its background; it fills the photo area instead of standing in it.
 * `college` is the student's FINAL admission (owner, 29 Dec 2026: show only the final allotment, no CAP round names).
 * `course` (optional): e.g. 'BAMS'.
 * `round` (optional): the round of the final admission, shown before "Final admission" (owner, 29 Dec 2026).
 * `fit: 'contain'` (optional, with `fill`): show the whole photo without cropping.
 * `pos` (optional, with `fill`): which part of the photo to show, as CSS object-position (default '50% 8%').
 */

export const ACHIEVERS = [
  {
    name: 'Gunjan Prashant Gotafode',
    round: 'CAP Round 3',
    college: 'Indutai Gaikwad Patil Ayurvedic and Research Center, Dhuti, Dongargaon, Wardha Road, Nagpur',
    course: 'BAMS',
    photo: '/images/achievers/gunjan-gotafode.webp',
    fill: true,
    // Show less wall above the head and more of the white coat (owner, 29 Dec 2026).
    pos: '50% 30%',
    width: 480,
    height: 640,
  },
  {
    name: 'Sarvashree Rajesh Shinkar',
    round: 'CAP Round 2',
    // Final admission (owner list, 29 Dec 2026).
    college: 'Government Ayurvedic College, Nagpur',
    course: 'BAMS',
    photo: '/images/achievers/sarvashree-shinkar-final.webp',
    // A normal photo (with its background), not a cut-out: it fills the photo area of the card.
    fill: true,
    width: 480,
    height: 600,
  },
  {
    name: 'Falguni Dilip Lepse',
    round: 'CAP Round 1',
    college: 'Smt. Shalinitai Meghe Ayurved Medical College & Hospital Research Centre at Bhilewada, Bhandara',
    course: 'BAMS',
    photo: '/images/achievers/falguni-lepse.webp',
    width: 283,
    height: 408,
  },
  {
    name: 'Jay Hemraj Chandankhede',
    round: 'CAP Round 4',
    college: 'Govindrao Wanjari Ayurvedic College and Research Center, Chikna Village, Nagpur',
    course: 'BAMS',
    photo: '/images/achievers/jay-chandankhede.webp',
    width: 338,
    height: 390,
  },
  {
    name: 'Krishna Shailendra Moglewar',
    round: 'CAP Round 3',
    college: 'Anantrao Kanse Homoeopathic Medical College, Alephata, Junnar, Pune',
    course: 'BHMS',
    photo: '/images/achievers/krishna-moglewar.webp',
    width: 298,
    height: 346,
  },
  {
    name: 'Siddhi Dnyaneshwar Thosare',
    round: 'CAP Round 3',
    college: 'SSS Radhikabai Pandav College of Physiotherapy, Nagpur',
    course: 'BPTh',
    // Photo to come (owner, 29 Dec 2026): the card shows initials until then.
  },
  {
    name: 'Vedanshi Ajay Tamrakar',
    round: 'Stray Vacancy Round 3',
    college: 'Vilasrao Deshmukh Ayurvedic Medical College and Research Centre, Mouda, Nagpur',
    course: 'BAMS',
    photo: '/images/achievers/vedanshi-tamrakar.webp',
    fill: true,
    // Cropped from the original so it fills the card with the head fully visible (owner, 29 Dec 2026).
    pos: '50% 0%',
    width: 736,
    height: 481,
  },
  {
    name: 'Aayushi Shudhodhan Bagde',
    round: 'Stray Vacancy Round 1',
    college: 'Somayya Ayurveda Medical College and Hospital, Bhadravati, Chandrapur',
    course: 'BAMS',
    photo: '/images/achievers/aayushi-bagde.webp',
    fill: true,
    pos: '50% 0%',
    width: 736,
    height: 481,
  },
]

/**
 * Engineering students (owner, 29 Dec 2026). College and branch names checked against the State CET Cell
 * CAP 2026-27 lists. Details still to come are marked; update them when the owner sends them.
 * `badge` replaces "Final admission" while the round is not known.
 */
export const ENGINEERING_ACHIEVERS = [
  {
    round: 'CAP Round 4',
    name: 'Aleena Shaikh',
    course: 'Artificial Intelligence',
    college: 'St. Vincent Pallotti College of Engineering & Technology, Nagpur',
    photo: '/images/achievers/aleena-shaikh.webp',
    fill: true,
    width: 736,
    height: 481,
  },
  {
    round: 'CAP Round 4',
    name: 'Himank Chopde',
    course: 'Instrumentation and Control Engineering',
    college: 'Vishwakarma Institute of Technology (VIT), Bibwewadi, Pune',
    photo: '/images/achievers/himank-chopde.webp',
    fill: true,
    // Passport photo shown whole, not cropped (owner, 29 Dec 2026).
    fit: 'contain',
    width: 362,
    height: 470,
  },
  {
    round: 'CAP Round 4',
    name: 'Vansh Roy',
    course: 'Computer Science and Engineering',
    college: 'Priyadarshini Bhagwati College of Engineering, Harpur Nagar, Umred Road, Nagpur',
  },
  {
    round: 'CAP Round 4',
    name: 'Himanshu Ajay Umredkar',
    course: 'CSE (AIML)',
    college: "Ankush Shikshan Sanstha's G.H. Raisoni College of Engineering, Nagpur",
    photo: '/images/achievers/himanshu-umredkar.webp',
    fill: true,
    width: 736,
    height: 481,
  },
  {
    round: 'CAP Round 4',
    name: 'Kushal Humane',
    course: 'Engineering',
    // Vidarbha Institute of Technology, Umred Road (CAP code 04193), confirmed by the owner; branch not shown.
    college: 'Vidarbha Institute of Technology (VIT), Umred Road, Nagpur',
    photo: '/images/achievers/kushal-humane.webp',
    fill: true,
    width: 736,
    height: 481,
  },
  {
    round: 'CAP Round 4',
    name: 'Sujal Balpande',
    course: 'Engineering',
    // College not given by the owner (29 Dec 2026): keep as is.
    college: 'College details coming soon',
    photo: '/images/achievers/sujal-balpande.webp',
    fill: true,
    width: 736,
    height: 481,
  },
]
