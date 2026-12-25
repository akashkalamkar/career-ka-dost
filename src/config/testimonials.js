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
  {
    name: 'Mehak Tamrakar',
    status: '12th pass-out',
    rating: 5,
    photo: '/images/testimonials/mehak-tamrakar.webp',
    quote:
      "I just completed my 12th in Arts and was very confused about what to do next. I came to Sir for DMIT and it cleared my confusion. I didn't know I was so good at maths, and I learned which fields I can go into. Sir also suggested very good options. I suggest you all come for DMIT and discover what you can do in life. Thank you!",
  },
]

/**
 * Google reviews, copied word for word from the Google Business Profile (only obvious spelling mistakes fixed),
 * shown in the "Google reviews" section of the Results page and as quotes on the service pages.
 * Not students' testimonials: these are public reviews on Google. Newest first (as on Google, 25 Dec 2026).
 */
export const GOOGLE_REVIEWS = [
  { name: 'Vaibhav Dhuve', college: 'Google review', status: 'Career guidance after Class 10', rating: 5, quote: "One of the best experiences for career guidance after Class 10. They helped us understand different streams and career options according to the student's interests. Parents should definitely consider taking professional guidance before making such an important decision." },
  { name: 'Shanmukh Tambekar', college: 'Google review', status: 'Online career guidance', rating: 5, quote: "We had a really good experience with Career Ka Dost. I booked an online career guidance session for my younger brother, who is in Class 9. The session lasted over an hour, and Bharat Rai Sir explained more than 50 career options in a clear and patient way. It helped us understand the different paths my brother can explore after school. The session was also very affordable, and the team was professional and supportive. Bharat Rai Sir said we could reach out for guidance in the future if we had questions or felt stuck. I'm glad we took the session and would recommend Career Ka Dost to families looking for career counselling in Nagpur." },
  { name: 'Kalpak Dorlikar', college: 'Google review', status: 'BAMS admission counselling', rating: 5, quote: "Had an excellent experience with Career Counselling Center for my brother's BAMS admission counselling. They guided us in choosing the best college based on his NEET marks, category, and preferred location. With their expert guidance, we got admission to one of the best colleges, which was also one of our dream colleges! Special thanks to Bharat Rai Sir and the entire team for their constant support, professionalism, and excellent guidance. Truly one of the best career counselling centres in Nagpur. Highly recommended to every student and parent!" },
  { name: 'Himanshu Umredkar', college: 'Google review', status: 'College admission', rating: 5, quote: 'Very good experience, I have low score in exam despite this I am in good college' },
  { name: 'Sarvashree Shinkar', college: 'Google review', status: 'Admission counselling', rating: 5, quote: 'Great experience, best counselling team.. thank you Bharat Rai Sir and Career ka dost team for making my admission journey easy.' },
  { name: 'Sachi Bhowate', college: 'Google review', status: 'MHT CET admission', rating: 5, quote: 'Bharat Sir provided excellent counseling, and I managed to get admission to a college despite having a percentile of 24 in MHT CET. They are wonderful people I secured this admission because of them so thanks to them, and I want to express my sincere gratitude' },
  { name: 'Kushal Humane', college: 'Google review', status: 'Career counselling', rating: 5, quote: 'Organization help a lot while choosing the good career path and with the guidance of Bharat Rai Sir its get very simple. For the future growth' },
  { name: 'Aleena Shaikh', college: 'Google review', status: 'Career counselling after 12th', rating: 5, quote: "Hi everyone, I'm Aleena Shaikh. I passed 12th std and I was very confused about my career, what to choose and what not to, and my score for JEE was not it. But Bharat Rai Sir had personally helped me a lot for choosing the perfect career for me and I am extremely satisfied with the college I got. I'll definitely recommend Career Ka Dost for choosing the career path which is best for you. Thank You." },
  { name: 'Ajay Umredkar', college: 'Google review', status: 'B.Tech admission', rating: 5, quote: 'Very good experience, I came here for admission counselling for 1st year b.tech admission. As a result I got very best engineering college of nagpur' },
  { name: 'Prajwal Gaikwad', college: 'Google review', status: 'Career counselling', rating: 5, quote: 'Great counselling experience! The team is professional, supportive, and provides clear and practical career guidance. Highly recommended for students and parents.' },
  { name: 'Vedanshi Tamrakar', college: 'Google review', status: 'Career counselling', rating: 5, quote: 'CKD is the only agency I can trust. Bharat Rai sir and his team are very cooperative and they counseled me from scratch. The right guidance and making right decision regarding career is very important and CKD is the best in this. Very grateful to the Team and Sir' },
  { name: 'Anshuja Bombarde', college: 'Google review', status: 'Career session', rating: 5, quote: 'Very welcoming and interactive session taken by sir. It is very informative and tries to bend your way of thinking with the moving world.' },
  { name: 'Liladhar Choudhari', college: 'Google review', status: 'Career counselling', rating: 5, quote: 'Very good experience. Understood all the doubts about my career. Many thanks to Bharat Rai Sir.' },
  { name: 'Umesh Gupta', college: 'Google review', status: 'Career counselling', rating: 5, quote: "Very helpful!! I'm very calm after their explanation and clarity. Believe them with your career and you will see the flowers in your future season." },
  { name: 'Sangita Sathe', college: 'Google review', status: 'Career counselling', rating: 5, quote: 'Had a great experience, this counselling cleared my doubts and problems and gave solutions.' },
  { name: 'Kusum Watkar', college: 'Google review', status: 'Career counselling', rating: 5, quote: 'It was a great experience. The counselors are knowledgeable and supportive. They provided proper guidance and helped me gain clarity about my career direction.' },
  { name: 'Rajesh Adikane', college: 'Google review', status: 'Career counselling', rating: 5, quote: 'Excellent counselling and good experience' },
  { name: 'Roshni Ali', college: 'Google review', status: 'Career counselling', rating: 5, quote: 'Bharat Rai is a standout professional who truly lives up to the name "Dost." He is exceptionally well-informed about the ever-changing education sector, providing insights that go far beyond standard advice. What really sets him apart is his calm and composed demeanor; no matter how anxious a student or parent might feel about the future, Bharat has a way of making every problem feel manageable. If you\'re looking for a friendly, knowledgeable guide to help navigate your career path, I highly recommend visiting him.' },
]
