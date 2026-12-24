/**
 * Student testimonials (Testimonials section of the Results page, with a photo). Google reviews are a separate list below. Add a new one by copying an entry.
 * `photo`: save a square-ish photo in `public/images/testimonials/` and use that path
 *          (leave it out and the student's initials are shown instead).
 * Shown as a slideshow: one card at a time, 5 seconds each, in this order. `college` (optional) adds a line under the name.
 */
export const TESTIMONIALS = [
  {
    name: 'Aleena Shaikh',
    status: '12th pass-out',
    rating: 5,
    photo: '/images/testimonials/aleena-shaikh-student.webp',
    quote:
      "I passed 12th std and was very confused about what career to choose, especially since my JEE score wasn't great. Bharat Rai Sir personally helped me a lot in choosing the right career, and I'm extremely satisfied with the college I got. I'd definitely recommend Career Ka Dost for choosing the career path that's best for you!",
  },
  {
    name: 'Disha Rangwani',
    status: 'Student',
    rating: 5,
    photo: '/images/testimonials/disha-rangwani.webp',
    quote:
      'I was very confused about my career and what to do, and I had no clear path. So I came here for career counselling, and this session really helped me. It helped me explore new opportunities. You should try it once. Thank you!',
  },
  {
    name: 'Himanshu Umredkar',
    status: '12th pass-out',
    rating: 5,
    photo: '/images/testimonials/himanshu-umredkar.webp',
    quote:
      "After 12th, my CET score was very low and I was very confused about which college and branch to choose. I found Bharat Rai Sir of Career Ka Dost on social media and visited his office. He counselled me, made my college list and helped me in the CAP round. Today I'm at G H Raisoni College of Engineering, Nagpur, one of the best colleges in the city. Thank you!",
  },
  {
    name: 'Neelam Gurdani',
    status: 'Student',
    rating: 5,
    photo: '/images/testimonials/neelam-gurdani.webp',
    quote:
      'Like every other student, I was also very confused about my dream career. Then I joined Career Ka Dost and got a clear vision of what to do. I would recommend you to join Career Ka Dost and get a clear vision of your dream career. Thank you!',
  },
]

/**
 * Google reviews, copied word for word from the Google Business Profile (only obvious spelling mistakes fixed),
 * shown in the "Google reviews" section of the Results page and as quotes on the service pages.
 * Not students' testimonials: these are public reviews on Google.
 */
export const GOOGLE_REVIEWS = [
  { name: 'Sachi Bhowate', college: 'Google review', status: 'MHT CET admission', rating: 5, quote: 'Bharat Sir provided excellent counseling, and I managed to get admission to a college despite having a percentile of 24 in MHT CET. They are wonderful people I secured this admission because of them so thanks to them, and I want to express my sincere gratitude' },
  { name: 'Ajay Umredkar', college: 'Google review', status: 'B.Tech admission', rating: 5, quote: 'Very good experience, I came here for admission counselling for 1st year b.tech admission. As a result I got very best engineering college of nagpur' },
  { name: 'Vedanshi Tamrakar', college: 'Google review', status: 'Career counselling', rating: 5, quote: 'CKD is the only agency I can trust. Bharat Rai sir and his team are very cooperative and they counseled me from scratch. The right guidance and making right decision regarding career is very important and CKD is the best in this. Very grateful to the Team and Sir' },
  { name: 'Sarvashree Shinkar', college: 'Google review', status: 'Admission counselling', rating: 5, quote: 'Great experience, best counselling team.. thank you Bharat Rai Sir and Career ka dost team for making my admission journey easy.' },
  { name: 'Prajwal Gaikwad', college: 'Google review', status: 'Career counselling', rating: 5, quote: 'Great counselling experience! The team is professional, supportive, and provides clear and practical career guidance. Highly recommended for students and parents.' },
  { name: 'Kushal Humane', college: 'Google review', status: 'Career counselling', rating: 5, quote: 'Organization help a lot while choosing the good career path and with the guidance of Bharat Rai Sir its get very simple. For the future growth' },
]
