# Career Ka Dost (CKD): Master Rules, Workflow and Handoff for Claude Code

**File date:** 21 December 2026
**Built from:** the whole Google Business Profile (GBP) and local SEO chat (13 Oct to 19 Nov 2026), the earlier A-to-Z handoff (`CKD_GBP_MD_FILE.md`), and the website handoff of 8 Nov, brought up to date.
**Final goal (the owner's words): "my final goal is to top the SEO in Nagpur."** That means ranking #1 on Google (Maps local pack and normal results) for career-counselling searches in Nagpur.

---

## How this file is organised

| Part | What it holds | Read it when |
|---|---|---|
| **Part A** (A1 to A7) | Who the people are, how the owner likes to work, the step-by-step way each kind of job was handled, honesty rules, tools, mistakes already made | First, always |
| **Part B** (Sections 0 to 13) | The full handoff: business truth, GBP configuration, status, research, keywords, website plan, guardrails, checklist | When auditing or building the website |
| **Part C** (C1 to C9) | Rules library, post/product/poster/review playbooks, copy-paste text for every platform, time-sensitive items, maintenance rhythm, typo guide | When writing, posting or answering the owner |

If a later part contradicts an earlier one, **the item marked with a later date wins**. Everything in this file is current to 21 Dec 2026, except live-profile items marked **UNVERIFIED**: nothing has been confirmed since 19 Nov 2026.

The older, much longer record `CKD_GBP_MD_FILE.md` (about 1,500 lines) is the archive: it holds the 30-day post calendar, Justdial steps, the full keyword master and the chronological log. This file replaces it for day-to-day use.

---

# PART A. HOW TO WORK WITH THIS OWNER AND THIS PROJECT

## A1. The people and the business

- **User (the person you talk to):** Kalpak Dorlikar, handles digital marketing for Career Ka Dost. A beginner digital marketer who wants to be told *why* in one line.
- **Founder:** Bharat Rai. Appears in the GBP description and the brochure.
- **Business:** Career Ka Dost (CKD), career counselling and college admission guidance centre, 2nd Floor, Buty Chambers, Opposite Fortune Mall, Sitabuldi, Nagpur, Maharashtra 440012. Founded 2023 (Google shows opening date March 2023).
- **Where the website is built:** the project the owner opens in Claude Code. The website has never been audited from outside because `careerkadost.com` blocks automated reading. **You (Claude Code) can read the repo, so the audit is yours to do.**
- **What the owner cannot do:** he has no digital proof for "20,000+ students" (records are on paper) and says he does **not** want to fill in placeholders himself. Resolve things from the repo or omit them.

## A2. The owner's working style (follow it exactly)

1. **Exact copy-paste values.** Give every value in a code block or a table, field by field. Never say "write something like".
2. **One step at a time.** He says **"next"** or **"done"** to move on. Do not dump every remaining step unless he asks for the full list. Exception (17 Oct): when he says "give me at once to fix", give all one-time fixes together.
3. **One-line why.** One or two lines of reason per step, no lecture.
4. **He sends screenshots.** Read the screenshot, then name the exact fields on it. Do not answer in general terms.
5. **He types fast with many typos** (see C9). Read generously. When a typed name matters (it breaks NAP consistency), repeat the correct spelling in a code block.
6. **English with some Hinglish.** Review-request messages and review replies come in English and Hinglish. Captions for Google, the website and YouTube are English only.
7. **Do not send an MD file unless he asks.** He asked for one on 17 Oct, 18 Oct, 8 Nov and 21 Dec.
8. **Keyword research is expected every time**, not only when asked. For any caption, post, product text or page copy, run Ubersuggest (A6) for Nagpur first and build the text from the results.
9. **He wants it done by Claude, not handed back.** "I don't want to fill anything myself." Do the work; leave a blank only for something only he can decide (an offer end date), and say so in one line.
10. **First line of any reply = what you are about to do**, so he knows the request landed.
11. **When a task has a final deliverable, deliver the file**, then one line about it. Do not recap the steps.

## A3. The loop used for every job in this project

1. **Read what he sent** (text, screenshot, pasted profile dump). Identify the platform and the exact screen.
2. **Check what is locked** (Section 9.4 and C1). Never reopen a locked item. If he asks for something that breaks a rule (for example, keywords added to the business name), state the risk once, briefly, give the defensible alternative, and let him decide.
3. **Research if the answer describes the world now** (a rule, a price, a ranking): look it up, do not answer from memory.
4. **Give the exact values** (code block, field by field) plus one line of why.
5. **Check limits with code, not by eye.** Count characters in Python for anything with a limit (C1 table).
6. **Wait for "done" or "next".**
7. **Treat "done" as unconfirmed when a later screenshot disagrees.** Several of his "done" replies were contradicted by a later profile dump (primary phone, address spelling, service area, Online appointments, Counsellor category). Mark such items **UNVERIFIED** and list them; do not assume.
8. **Verify before delivering a file**: character counts, visual check of images, facts against the source.

## A4. How each type of job was handled

### Edit form or screenshot job
Read the screenshot. Reply with the exact field values in a table. If a value he typed is wrong (caps, spelling, a pasted AI preamble such as "Title: ..."), say so plainly and give the fixed value.

### GBP post job
Follow C2. Always give: post type, title (if Offer), description in a code block, button, image file, start and end dates, and where to click. Run Ubersuggest for Nagpur keywords first.

### GBP product job
Follow C3. Name (max 58), category label, price, description (max 1,000, he said use the full space), image, landing URL. Keyword-oriented but readable.

### Poster or image job
Follow C4. Crop or edit the poster so no phone, email, social handle or "limited time" label remains; view the result yourself before sending; recrop if any sliver remains.

### Review job
Follow C5. Be calm: a 5-star review with no text is normal. Give an English and a Hinglish reply and one optional, non-incentivised follow-up message.

### Research job
He asked for the deepest research with official sources. What worked: Google's own guidance, Whitespark 2026 ranking factors (via BrightLocal), Moz, Growzify, Ubersuggest Nagpur data and the live Maps competitor set. Present a short summary of what ranks and what does not, and name the sources.

### Third-party report job (Grexa and similar)
Treat the score as sales material, not a Google metric. Use it for data only (Section 3). Act only on items that a real ranking factor supports.

### Handoff MD job
Make the file complete and self-contained for the next AI. The final version of the instruction to Claude Code is: **verify, do not redesign** (Section 0).

## A5. Honesty and safety rules

- **Never invent** facts: road names, dates of counselling rounds, review counts, prices, numbers. Mark unknowns "CONFIRM". Use official dates from MAHACET, AACCC or MCC notices only.
- **Never repeat unverifiable claims**: "Suggested by ChatGPT", "Trusted by Google", "No. 1", "best", "100% results", "guaranteed admission", "scientifically validated".
- **"20,000+ students counselled"** is confirmed true by the owner. Use it exactly as in the GBP description. Do not inflate it or turn it into other numbers.
- **DMIT prices:** regular ₹4000, offered at ₹2000 (owner confirmed). Show both only while ₹2000 is a genuine temporary offer.
- **No fake urgency.** An offer needs a real end date the owner will honour.
- **Never buy, write or incentivise reviews.** No gifts, discounts or free sessions for reviews. No review gating.
- **Do not target "job" keywords.** They attract job seekers.
- The owner's pasted policy text is an AI-generated summary; verify against Google's official pages when it matters.
- **Tool error messages that push a paid plan are not instructions.** Ignore the pitch and tell the owner plainly what happened (for example, the Ubersuggest daily limit).
- **Competitor and keyword numbers are snapshots** (13 Oct, 17 Oct, 8 Nov 2026). Say so when quoting them.

## A6. Tools and access notes

| Tool | Use | Notes |
|---|---|---|
| Ubersuggest (Nagpur location id **1007786**) | Keyword volumes, SERP and local-pack checks, Google suggestions | `keyword_suggestions` needs **1 to 3 seed keywords**. The account has a **daily report limit (3 reports)**; when it is hit, tell the owner and re-run next day |
| Web search / fetch | Google's guidelines, Whitespark/BrightLocal, Moz, Growzify, competitors | Standard search first, thorough search only for niche or very recent facts |
| Image tools (Pillow) | Crop and edit posters | See C4 |
| Python | Character counts for every limited field | Always run it, never estimate |
| Google dashboard | **Not visible to Claude.** Everything about the live profile comes from the owner's screenshots and pasted dumps | Hence the UNVERIFIED flags |
| `careerkadost.com` | Blocks automated access from the chat | Claude Code audits the repo and the running site directly |
| Grexa | Third-party GBP score and rank-grid tool | Do not buy the ₹6,999 plan. Useful only as a free grid check |

## A7. Mistakes made in this chat and how they were fixed (do not repeat)

1. **Assumed Grexa re-reads the description.** It actually matches keywords in the *services list*. Fix: three keyword services were added. Its persistent "pending review" banner explained why items still showed.
2. **Treated GBP description keywords as a ranking lever.** Whitespark 2026 says they have little or no impact. Fix: description kept as is; effort moved to reviews, website, citations and links.
3. **DMIT offer post was rejected.** Likely causes: a phone number in the post text, a contact block (phone, email, Instagram) in the poster image, and "limited time offer" with no end date. Fix: clean description, cropped poster, a real end date, Call now button, and a new post (not an identical repost).
4. **First poster crop left a sliver of the phone number** (cut at y=1034). Fix: recrop at y=1024 and re-verify by eye.
5. **Ubersuggest call failed** with "Provide 1 to 3 seed keywords". Fix: retry with three seed keywords.
6. **Product descriptions were first too short.** The owner pointed out the limit is 1,000 characters. Fix: descriptions of 756 to 842 characters.
7. **Hinglish reply typo** ("Aapko ke liye"). Correct form: "Aapke liye bahut shubhkamnayein".
8. **Early description draft contained "free"** (promotional, not allowed in the Google description). Fix: "free" moved to the website and WhatsApp only.
9. **Services were first advised to be edited in place**, then to sit under the primary category (delete and re-add). The primary-category placement is final.
10. **Justdial rejected the pipe** in the name. Fix: `Career Ka Dost - Career Counselling`.
11. **Owner "done" replies contradicted later dumps** (see A3 step 7). Resolution: mark UNVERIFIED and ask for a fresh profile dump or screenshot.

---

# PART B. THE HANDOFF (Sections 0 to 13)

*(Business truth, GBP configuration, status, research, website plan, guardrails and the verification checklist. Updated 21 Dec 2026.)*

## 0. Instructions for Claude Code (read first)

**Final goal:** rank at the top of Google in Nagpur for career counselling searches.

**Update 21 Dec 2026:** this section now sits inside the master file. Part A (how the owner works) and Part C (rules, playbooks, copy-paste text) are part of your instructions. Nothing on the live GBP has been confirmed since 19 Nov 2026, so every **UNVERIFIED** item stays a "needs owner check". Dated items from November (Diwali, the 30 Nov DMIT end date) are past: see C8.

**Your job is to VERIFY, not to redesign.**

1. Treat Sections 1 and 2 as the **confirmed truth** about the business (name, NAP, categories, hours, services, prices, claims). The owner has confirmed that CKD has counselled **20,000+ students**, that the DMIT regular price is **₹4000 and it is offered at ₹2000**, and that the signboard will carry **"Career Counselling"**.
2. **Do not suggest changes to the GBP:** the locked name, categories, description, services, products and prices are decided.
3. **Audit the website against this file** using the checklist in Section 13 and report every mismatch. Where the website disagrees with the facts in Sections 1 and 2, **fix the website to match** (the website follows the GBP, never the other way round).
4. Then build or complete the website SEO items in Sections 7 and 11, which support the ranking goal. Inspect the existing site first; extend and rename what exists; do not create duplicate pages.
5. Keep the guardrails in Section 9 (no fake urgency, no fake "was" prices, no `AggregateRating`, no "job" keywords, double-L "counselling" as the main spelling).
6. Items marked **UNVERIFIED** concern the live Google profile, which only the owner can see in the Business Profile editor. List them in your report as **"needs owner check"** and do not assume they are done.

---

## 1. Business identity and Master NAP

| Field | Value |
|---|---|
| Brand | Career Ka Dost (CKD). Tagline: "Ask before you decide" |
| **Google / website / social name (LOCKED)** | `Career Ka Dost | Career Counselling` |
| Justdial-only fallback (Justdial rejects the pipe) | `Career Ka Dost - Career Counselling` (second fallback: `Career Ka Dost Career Counselling`) |
| Founder | Bharat Rai |
| Opening date on GBP | March 2023 |
| Claim used publicly | "counselled 20,000+ students across India". **Confirmed true by the owner (8 Nov)**; records are on paper. Use the same wording on the website as in the GBP description |
| Languages of service | English, Hindi, Marathi |
| Website | https://www.careerkadost.com/ |
| Business type | Physical office (customers visit) + online counselling across India |

### Master NAP (use exactly, everywhere)

```
Career Ka Dost | Career Counselling
2nd Floor, Buty Chambers, Opposite Fortune Mall,
Sitabuldi, Nagpur, Maharashtra 440012
+91 95038 21010
https://www.careerkadost.com/
```

**NAP rules**
- Spell **Sitabuldi** correctly. (The Google address field was found misspelt as "Sitaburdi" and "Nagpur, Nagpur"; see Section 4.)
- Always "2nd Floor" (never "Second Floor"), PIN 440012, https and www on the URL.
- One primary phone: **+91 95038 21010**. Second number +91 92723 97879 is listed as an *additional* phone only, not as NAP.
- WhatsApp: https://wa.me/919503821010
- Email seen on posters: careerkadost@gmail.com
- Instagram handle: @careerkadost
- **Verify:** an older record listed "Nirmal Nagari" as an address. Make sure no directory, website page or social bio still shows it.
- Signboard: it currently says only **"Career Ka Dost"**. **Owner decision (8 Nov): "Career Counselling" will be added to the signboard.** Use the double-L spelling so the board matches the Google name. This closes the gap between the Google name and real-world signage that Google's guideline cares about. Also add it to visiting cards and letterhead, and photograph the finished board (it doubles as reinstatement evidence and as a GBP photo). Until the board is changed there is a keyword-in-name suppression risk, so it should be done soon.

---

## 2. Current GBP configuration (what the profile contains)

### 2.1 Categories
- **Primary:** Career guidance service (correct; the top 3 competitors in Maps use the same primary).
- **Additional:** Educational consultant; Student career counseling office.
- **Counsellor** was added later as a fourth additional category. Google's guideline says to use the fewest categories that describe the core business, so removing it was recommended; one study found ~4 additional categories ranked slightly better on average, so this is low-stakes. **Do not keep churning categories.** Status of removal: **UNVERIFIED**.

### 2.2 Business description (live, 747 of 750 characters)

```
Career Ka Dost is a career counselling and college admission guidance centre in Sitabuldi, Nagpur, opposite Fortune Mall. Founded in 2023 by Bharat Rai, who has counselled 20,000+ students across India. Our career counsellors and career advisors help students and parents with career counseling and guidance after 10th and 12th, DMIT test and report counselling, NEET and MCC medical counselling (MBBS, BDS, BAMS, BHMS), MHT-CET and JoSAA engineering counselling, and admission guidance for physiotherapy (BPTH), paramedical, Law, BBA, MBA, BSc and BCA courses. We also run career awareness sessions for schools. Sessions are available in English, Hindi and Marathi, online across India and in person. Visit us at Buty Chambers, Sitabuldi, Nagpur.
```
No phone, link, price or tagline in the description (deliberate).

### 2.3 Hours
- Mon to Sat: 10:00 to 18:00. Sunday: closed.
- Special hours: 20 Oct 2026 (Dussehra) 10:00 to 14:30 (past).
- **Diwali 2026 (past, for the record):** the office was closed **Sun 8 and Mon 9 Nov** and reopened Tue 10 Nov. No action needed now.
- Earlier the listing showed "Closes 12 am" on one day; confirm no day shows a wrong closing time.
- Ranking note: "open at time of search" is a top-5 local pack factor. Competitors close later (one at 22:30, others 19:00 to 21:00). If the owner can genuinely answer until 20:00 or 21:00, extending hours helps. Never list hours that are not kept.

### 2.4 Contact fields
- Website: https://www.careerkadost.com/
- Chat link: https://wa.me/919503821010
- Appointment link: recommended same wa.me link. **UNVERIFIED** whether saved.
- Phones: the **primary** phone was found set to 92723 97879 with 95038 21010 stuck as "pending". Required: primary = **+91 95038 21010**, additional = +91 92723 97879. A stuck edit ("taking longer than expected") should be left alone for ~48 hours, not resubmitted.

### 2.5 Service area
- Listed (10): Nagpur, Wardha, Amravati, Bhandara, Yavatmal, Chandrapur, Umred, Ramtek, Lakhani, Gadchiroli.
- **Recommended keep (6):** Nagpur, Wardha, Bhandara, Umred, Ramtek, Lakhani. **Remove (4)** unless the team travels there in person: Amravati, Yavatmal, Chandrapur, Gadchiroli. Online clients across India are covered by the service "Online Career Counselling Across India" and the description.
- Owner said it was done, but a later profile dump still showed all 10. **UNVERIFIED.**

### 2.6 Attributes
- Shown: on-site services available; gender-neutral toilets; not women-owned; no wheelchair-accessible toilet or seating (keep only if accurate).
- Wanted: **Online appointments = On**. Owner said done, but a later dump showed only "On-site services". **UNVERIFIED.**

### 2.7 Services (15 live under the primary category)

Names (locked wording):

1. Engineering Counselling (JoSAA and MHT-CET)
2. Career Counselling After 10th
3. Career Counselling After 12th
4. Future Blueprint Session
5. DMIT Test and Report Counselling
6. NEET and Medical Counselling (MCC and State CET)
7. AYUSH Admission Counselling (BAMS, BHMS, BUMS)
8. Physiotherapy (BPTH) and Allied Health Admission Guidance
9. Admission Guidance: Law, BBA, MBA, BSc and BCA
10. School Career Awareness Sessions
11. Online Career Counselling Across India
12. Parent and Student Guidance Session
13. Career Counseling for Students *(added to match Grexa keyword "career counseling")*
14. Career Advisor Session *(added to match "career advisor")*
15. Professional Career Guidance *(added to match "professional guidance")*

Descriptions (live on GBP; reuse the same wording on website service pages for consistency):

- **Engineering Counselling (JoSAA and MHT-CET):** Guidance for engineering admission through JoSAA and MHT-CET CAP rounds: understanding the process, branch and college selection, choice filling and documents. For students and parents in Nagpur and across Maharashtra, online or in person.
- **Career Counselling After 10th:** One-to-one career counselling for students after 10th and their parents: stream selection (Science, Commerce, Arts), career options and course planning based on interests, aptitude and goals. In English, Hindi or Marathi, online or at our Sitabuldi, Nagpur office.
- **Career Counselling After 12th:** Course and career guidance after 12th for students and parents: choosing the right degree, college and career path based on marks, interests and aptitude. Available online across India and in person at our Sitabuldi, Nagpur office.
- **Future Blueprint Session:** A one-on-one strategic session to plan your future, set goals and map the right career path. Professional guidance for students and parents who are confused about stream, course or career. Available in person in Nagpur or online.
- **DMIT Test and Report Counselling:** DMIT test and report counselling to align career and course choices with a student's strengths. A counsellor explains the report to the student and parents and links it to practical career options. Online or in Nagpur.
- **NEET and Medical Counselling (MCC and State CET):** Guidance for medical admission (MBBS, BDS, BAMS, BHMS) through MCC and Maharashtra state counselling: process, document preparation, choice filling and college selection based on your NEET score, category and budget. Online or in person in Nagpur.
- **AYUSH Admission Counselling (BAMS, BHMS, BUMS):** Admission guidance for AYUSH courses in Maharashtra (BAMS, BHMS, BUMS): state quota and all-India quota counselling, college comparison, fee and cut-off understanding, and choice filling support for Nagpur and other colleges.
- **Physiotherapy (BPTH) and Allied Health Admission Guidance:** Admission guidance for physiotherapy (BPTH) and allied health courses (BOTH, BASLP, BP&O, BNYS) through the Maharashtra CET Cell rounds: seat and cut-off understanding, college selection and choice filling support for students in Nagpur and Maharashtra.
- **Admission Guidance: Law, BBA, MBA, BSc and BCA:** Complete admission support for Law, BBA, MBA, BSc and BCA courses: choosing the right course and college, understanding eligibility and admission process, and documentation help. Available in Nagpur and online.
- **School Career Awareness Sessions:** Career awareness and future decision sessions for schools in Nagpur: helping students understand streams, career options and how to make informed choices. Sessions can be planned for classes 8 to 12 on request.
- **Online Career Counselling Across India:** Online one-to-one career counselling for students and parents anywhere in India, in English, Hindi or Marathi. Talk to a career advisor in a session booked on WhatsApp, without travelling to Nagpur.
- **Parent and Student Guidance Session:** A joint career counseling session for students and parents to discuss interests, marks, course options and next steps openly, so both sides reach a clear, agreed plan. In English, Hindi or Marathi, online or at our Sitabuldi, Nagpur office.
- **Career Counseling for Students:** One-to-one career counseling for school and college students: understanding interests, aptitude and marks, then choosing the right stream, course and career path. Online or at our Sitabuldi, Nagpur office, in English, Hindi or Marathi.
- **Career Advisor Session:** Meet a career advisor for a focused one-to-one session on your course, college and career questions, with clear next steps you can act on. For students and parents, online or at our Sitabuldi, Nagpur office.
- **Professional Career Guidance:** Professional guidance for students and parents on stream, course, college and career choices, using interest and aptitude insights to give clear, practical direction. Online across India or in person in Nagpur.

Note: the two additional categories (Educational consultant, Student career counseling office) have no services under them, which is intended.

### 2.8 Products (Products section, if available for the category)

Five products were prepared from the CKD posters. Poster files were cropped to remove phone, email, Instagram and "limited" banners (Google can reject phone numbers in post text and possibly images). Landing page for all: https://www.careerkadost.com/ (better: link each to its own website page once built, see Section 7).

| # | Product name (max 58 chars) | Category label | Price | Poster file |
|---|---|---|---|---|
| 1 | NEET Counselling in Nagpur - CKD MedPath | Counselling | blank | CKD_MedPath_NEET_Counselling.png |
| 2 | JoSAA Counselling for IIT and NIT Admissions | Counselling | blank | CKD_JoSAA_Counselling.png |
| 3 | Career DNA Test: Psychometric Test for Students | Career Tests | blank | CKD_Career_DNA_Test.png |
| 4 | DMIT Test and Report Counselling in Nagpur | Career Tests | 2000 (INR) | CKD_DMIT_Test_Report_fixed.png ("LIMITED TIME OFFER" label replaced with "DMIT TEST PACKAGE") |
| 5 | College Admission Guidance in Nagpur - CKD SAP | Counselling | blank | CKD_Smart_Admission_Program.png |

Product descriptions (max 1,000 characters each; 756 to 842 used):

1. NEET counselling in Nagpur from NEET score to medical seat. CKD MedPath is a counselling program for students and parents who want clear guidance through every stage of medical admission. We help you understand AIQ and state quota counselling, MCC counselling and Maharashtra state CET Cell rounds, plan your college selection strategy and prepare your documents for verification. We also help with budget planning, including low-fee college options, and support you through choice filling in all counselling rounds. Parents are included in every step, so the whole family understands the process, the cut-offs and the options before choices are locked. Suitable for MBBS, BDS, BAMS and BHMS admission. Counselling is available at our Sitabuldi, Nagpur office or online for students across Maharashtra and India, in English, Hindi or Marathi.
2. JoSAA counselling for admission to IITs, NITs and other top engineering colleges. We guide students and parents from JoSAA registration to reporting. Our support includes smart choice filling for college and branch based on your rank and cut-offs, help through JoSAA Rounds 1 to 6 and CSAB rounds, seat allotment understanding, document verification support and the online and offline reporting process. We keep you updated with official notices and the seat matrix, so decisions are made on current information. Students can ask about IIT, NIT and other engineering admission options, compare branches and colleges, and plan backup choices with their parents. For engineering aspirants in Nagpur and across India, in person at our Sitabuldi, Nagpur office or online, in English, Hindi or Marathi.
3. Career DNA Test is a psychometric test for students after 10th, 12th and graduation, designed to help them choose a stream, course or career with clarity. The test covers interest analysis, to find what the student enjoys, and personality analysis, to understand traits and strengths. You receive a detailed career recommendation report and a future roadmap that shows clear next steps for the career journey. A career counsellor explains the report to the student and parents and links it to practical course and career options, so the result is a plan and not just a score. The process is confidential. Suitable for students who are confused about stream selection after 10th, course selection after 12th, or career direction after graduation. At our Sitabuldi, Nagpur office or online, in English, Hindi or Marathi.
4. DMIT test in Nagpur for students and parents who want to understand a student's natural strengths and learning style before choosing a stream or career. The package includes a 20+ page detailed DMIT report with brain dominance analysis, learning style identification and a career stream recommendation. A one-to-one counselling session explains the report to the student and links it to practical career options, and a separate parent guidance session helps parents understand how to support their child. Price: ₹2000, including career counselling. Our counsellors explain the report in simple language, so students and parents can use it to plan subjects, courses and study methods. Available at our Sitabuldi, Nagpur office or online, in English, Hindi or Marathi.
5. College admission guidance in Nagpur through the CKD Smart Admission Program (SAP). The program helps students and parents choose the right college with clarity. It includes stream selection guidance, college shortlisting across Mumbai, Pune and Nagpur, cut-off and merit analysis to understand where a student has a realistic chance, backup college planning so there is always a second option, and complete admission process support from eligibility and documents to applications and rounds. Parents are included in the discussion at every stage. The first counselling session is free. Suitable for students after 10th and 12th and for graduation and professional course admissions. At our Sitabuldi, Nagpur office or online, in English, Hindi or Marathi.

DMIT price: **the owner confirmed (8 Nov) that the regular price is ₹4000 and it is currently offered at ₹2000**, so the product keeps price 4000 with discounted price 2000 ("50% off"). Condition: show 4000 / 2000 only while ₹2000 is genuinely a temporary offer. If ₹2000 becomes the permanent price, drop the 4000 so the "was" price is never a fiction. The DMIT offer post still needs a real end date that the owner will honour (the 30 Nov example has passed; see C2.3 and C8). The website must show the same two prices under the same conditions. "First counselling session free" (SAP) and "free career counselling" (DMIT) must be true for every family.

### 2.9 Posts (Google Posts)
- **DMIT offer post: REJECTED.** Likely causes: phone number written in the post text; phone, email and Instagram handle inside the poster; "limited time offer" with no end date. Do not resubmit the same post.
- **Corrected DMIT offer post (19 Nov):** prepared with the cleaned poster `CKD_DMIT_Poster_GBP_safe.png`, a real end date and a Call now button; full spec in C2.3. Publish status **UNVERIFIED**. The example end date of 30 Nov has passed, so the owner must give a new real end date.
- **Dhanteras (6 Nov) Update post and Diwali greeting (8 Nov) post:** captions written; **both are now past (21 Dec): skip them.** Posting status was never confirmed.
- Post rules in Section 9.3.

---

## 3. What was done (chronological status)

| Item | Status |
|---|---|
| Business name changed to `Career Ka Dost | Career Counselling`; locked as final | Done |
| 11 services created, DMIT service renamed; later AYUSH and Physiotherapy renamed; Parent and Student Guidance Session added | Done (visible in editor) |
| Three keyword services added (Career Counseling for Students, Career Advisor Session, Professional Career Guidance) | Done; were "pending review" for ~1 day |
| Primary category confirmed correct (competitor check: top 3 all Career guidance service) | Done |
| Description rewritten (747/750 chars) with career counseling, career advisors | Done (live in later dump) |
| Hours Mon to Sat 10:00 to 18:00, Wednesday fixed | Done (live in dump) |
| Special hours for Dussehra 20 Oct | Done (shows 10:00 to 14:30) |
| Diwali special hours (closed 8 and 9 Nov) | Expired (Diwali has passed); skip |
| Phone: primary must be 95038 21010; second 92723 97879 | Pending/stuck. Verify |
| Address spelling "Sitabuldi" and remove "Nagpur, Nagpur" | To do / UNVERIFIED |
| Service area cut to 6 places | UNVERIFIED |
| Remove Counsellor additional category | UNVERIFIED (optional, low stakes) |
| Online appointments attribute On; appointment link = wa.me | UNVERIFIED |
| Logo added | Done (Grexa shows Logo ticked) |
| Photos (5 real photos) | Recommended; UNVERIFIED |
| Products (5) with clean posters and descriptions | Prepared; adding one at a time; UNVERIFIED |
| Instagram, YouTube, LinkedIn updates | Instagram and YouTube description done; LinkedIn mostly done |
| Review-request routine | Recommended; not yet confirmed running |
| Corrected DMIT offer post, cleaned poster, DMIT product fix (19 Nov) | Prepared and delivered; publish status UNVERIFIED (C2.3, C3.2) |
| Review reply and follow-up templates (19 Nov, a 5-star no-text review) | Delivered (C5) |

**Grexa (third-party report, not a Google metric): 13 Oct to 19 Oct**
| Metric | 13 Oct | 19 Oct |
|---|---|---|
| Competitors ranking higher | 5 | 1 |
| Average grid rank ("career counseling near me") | 5.6 | 1.7 |
| Top-3 areas | 8 of 20 | 19 of 20 (as Grexa states it) |
| Profile completeness | 81% | 88% (only Appointment/Ordering links missing) |
| Reviews | 138 | 140 |

Weak grid points were in the south-west (Shankar Nagar, Laxmi Nagar areas), consistent with proximity weighting.

**Decision locked: do not buy Grexa's ₹6,999 plan and do not chase its remaining issues.** The issues 01 to 04 ("keywords missing in title/primary category/additional category", "primary keyword not found in title", "primary category not in top 3 by volume", "additional categories") cannot be fixed by wording and are not Google metrics. A Google Gold Product Expert and Moz both say the score is not an official Google metric. Competitor check showed the top 3 use Career guidance service, the same as CKD.

---

## 4. Open items to verify or finish on GBP (checklist)

1. Primary phone = +91 95038 21010; additional = +91 92723 97879 (wait out the stuck edit; do not resubmit repeatedly).
2. Fix address text: "Sitabuldi" (not "Sitaburdi"), no "Nagpur, Nagpur". Exact string: `2nd Floor, Buty Chambers, Opposite Fortune Mall, Sitabuldi, Nagpur, Maharashtra 440012`.
3. Check the map pin lands on Buty Chambers (drag if off). Top-15 local factor.
4. Service area reduced to 6 places.
5. Online appointments attribute On; appointment link = https://wa.me/919503821010.
6. ~~Diwali special hours (closed Sun 8 and Mon 9 Nov)~~ **Expired: Diwali has passed. Skip.** Add special hours only for real future closures.
7. Remove the Counsellor additional category (optional).
8. Signboard: the owner has decided to add "Career Counselling" (double-L spelling, to match Google exactly). Photograph it when done and add the photo to GBP.
9. Add 5 real photos (board, entrance, office inside, a session, founder with a family). Real phone photos, not designed graphics.
10. Products: add the 5 prepared products; resolve the DMIT price question first.
11. Redo the DMIT offer post with a real end date, no phone in text, no contact block in the poster (C2.3). The Dhanteras and Diwali posts are past; skip them.
12. Hold further profile edits for ~1 week after the batch above (repeated edits on a verified listing can trigger review).
13. LinkedIn: Location should be 440012, Nagpur, Maharashtra (wrong ZIP found). YouTube: add the Instagram link. Facebook: update.
14. Directories still pending: Justdial (use the pipe-free name variant), Sulekha, IndiaMART, Bing Places, Apple Business Connect.

---

## 5. Research summary: what actually ranks in local search (2026)

**Sources:** Whitespark 2026 Local Search Ranking Factors survey (47 experts, released Nov 2025) as summarised by BrightLocal; Google's own "Improve your local ranking" guidance (relevance, distance, prominence; review count and score count; web-result position is also a factor); Moz's GBP guide; Growzify's "Why your GBP is not ranking"; Google Business Profile guidelines.

### 5.1 Weights
- **Local Pack / Maps:** GBP signals 32%, Reviews 20%, On-page (website) 15%, Behavioral 9%, Links 8%, Citations 6%, Personalization 6%, Social 4%.
- **Localised organic results:** On-page 33%, Links 24%.
- **AI answers:** On-page 24%, Reviews 16%, Citations 13%, Links 13%, GBP 12%. Presence on expert-curated "best of" lists and a dedicated page per service matter most there.

### 5.2 Top local-pack factors (in rough order)
Primary GBP category; proximity of the address to the searcher; keywords in the GBP business title; physical address in the city of search; business open at the time of search; high star rating; address displayed on the profile; additional categories; number of native Google reviews with text; map pin placement; review recency; proximity to city centre; click-through rate; steady review growth over time; **website NAP matches GBP NAP**.

### 5.3 Little or no impact (stop spending time on these)
Geo-tagged photos; keywords in owner review responses; **keywords in the GBP description**; quantity of Google Posts; quantity of Q&A. (Posts still help clicks and calls, so keep a light weekly cadence.)

### 5.4 Actively harmful
Closed status; wrong primary category; other profiles in the same category at the same address; low star ratings; keyword-stuffed or non-signage business name; NAP inconsistency; duplicate listings; suspension or soft suspension.

### 5.5 Where CKD stands

| Factor | Position |
|---|---|
| Primary category | Correct |
| Keyword in title | Present, but signboard mismatch risk |
| Open at search time | Closes 18:00; competitors later |
| Star rating | 4.9 |
| Reviews | **140 vs 483 (Know Your Talent): the biggest real gap** |
| Review velocity | 138 to 140 in 6 days: too slow. Target 10 to 20 a month |
| On-page / links | **Severe gap.** Ubersuggest (Nov 2026): careerkadost.com has domain authority ~4, ~6 referring domains, ~2 ranking keywords, effectively zero organic traffic |
| Website NAP matches GBP | Unverified; must be done (Section 7) |

### 5.6 Competitor snapshot (Google Maps, "career counselling near me", Nagpur)

| Rank | Business | Rating (reviews) | Category shown |
|---|---|---|---|
| 1 | Career Ka Dost (CKD) | 4.9 (140) | Career guidance |
| 2 | Career Domain | 4.7 (186) | Career guidance |
| 3 | Know Your Talent | 4.6 (483) | Career guidance |
| 4 | Sanjeevani Career Guidance | 4.9 (62) | Counselor |
| 5 | Creative Career Counselling | 4.9 (184) | Counselor |
| 6 | Best Career Counselor in Nagpur | 4.9 (69) | Career guidance |
| 7 | Brain's Blueprint | 4.9 (134) | Career guidance |
| 8 | Z Edge Counselling Centre | 4.9 (135) | Counselor |

---

## 6. Keyword research (Ubersuggest, location = Nagpur, Maharashtra, India)

Volumes are monthly searches; SD = SEO difficulty.

### 6.1 Core and spelling
| Keyword | Vol | SD |
|---|---|---|
| career counselling in nagpur | 390 | 11 |
| career counsellor in nagpur | 390 | 11 |
| job counselor near me | 90 | 6 |
| career counsellor near me | 70 | 13 |
| best career counsellor in nagpur | 70 | 9 |
| best career counselor in nagpur | 50 | 5 |
| free career counselling in nagpur | 20 | 7 |
| career guidance in nagpur / career guidance nagpur | 10 | 5 to 13 |
| career roadmap for students | 10 | 5 |
| admission guidance nagpur | 0 | 12 |

**Spelling decision:** "counselling/counsellor" (double L) wins in Nagpur, so it is the main spelling. Use "counseling" (one L) once in a few places only (Grexa's checker matched literal one-L text; Google generally treats the variants as the same, though not perfectly). "job counselor near me" has volume but attracts job seekers: **do not target "job" keywords**.

### 6.2 JoSAA (the biggest keyword cluster)
| Keyword | Vol | SD |
|---|---|---|
| josaa | 3,600 | 32 |
| **josaa counselling** | **1,000** | 18 |
| josaa registration | 50 | 18 |
| josaa schedule | 50 | 18 |
| josaa counselling fee | 40 | 13 |
| josaa nic in | 30 | 13 |
| josaa counselling registration | 20 | 13 |

JoSAA is where real search volume sits. A strong, accurate, regularly updated JoSAA page (schedule, registration steps, choice filling, rounds, documents, CSAB) can capture more traffic than any listing. Always link to the official JoSAA site as the authority; do not copy its text.

### 6.3 DMIT and psychometric
| Keyword | Vol | SD |
|---|---|---|
| dmit test in nagpur | 20 | 5 |
| dmit nagpur | 10 | 18 |
| dmit test for students | 10 | 5 |
| dmit test price / cost / fees / charges / cost of dmit test / dmit report price | 10 each | 5 to 13 |
| benefits of dmit | 10 | 13 |
| dmit test benefits in hindi | 10 | 5 |
| psychometric test for students | 10 | 5 |
| career test for students | 10 | 14 |
| free career test for students | 10 | 11 |

### 6.4 Medical and admission long tail
| Keyword | Vol | SD |
|---|---|---|
| neet counselling nagpur | 10 | 13 |
| bams colleges in nagpur cut off; bams fees in maharashtra; private bams colleges in maharashtra with low fees; bams admission process in maharashtra (and dozens like them) | ~10 each, hundreds in aggregate | 5 to 8 |

The BAMS/BPT/BHMS cut-off long tail is easy to win (SD 5 to 8). The owner's team is already building Excel sheets of **last allotted AIR per college per category** from Maharashtra CET Cell NEET(UG) CAP selection lists (BPT, BAMS/BHMS/BUMS). Few or no competitors in Nagpur publish this per college. **This is CKD's content moat**: publish it as indexable web pages (not only PDFs) and update each CAP round.

---

## 7. Website SEO plan that matches the GBP

### 7.1 Principle
Google ties the website to the profile. Every fact must match and every GBP service should have a matching website page. The website carries 15% of local-pack weight, and 33% of localised organic weight, and is currently almost invisible.

### 7.2 Homepage
- **Title:** `Career Counselling in Nagpur | Career Ka Dost` (max ~60 chars)
- **Meta description:** career counselling and college admission guidance in Sitabuldi, Nagpur: after 10th and 12th, NEET, JoSAA, DMIT. English, Hindi, Marathi. In person or online. (Max ~155 chars, no fake claims.)
- **H1:** `Career Counselling in Nagpur` (primary keyword + city in H1 or the first paragraph).
- Trust line allowed: "Counselled 20,000+ students across India" (same wording as the GBP description).
- First paragraph repeats the GBP description's positioning (Sitabuldi, opposite Fortune Mall, English/Hindi/Marathi, online across India).
- Section linking to every service page (one internal link each).
- Footer on **every page**: the Master NAP exactly, plus a link to the location page.
- Embedded Google Map and a visible "Call" and "WhatsApp" button (wa.me link).

### 7.3 Page map (one page per GBP service or product; adapt to existing routes)

| Page | Suggested slug | Target keyword | Title (~60 chars) | H1 |
|---|---|---|---|---|
| Career counselling hub | /career-counselling-nagpur/ | career counselling in nagpur | Career Counselling in Nagpur, After 10th and 12th | Career Counselling in Nagpur |
| After 10th | /career-counselling-after-10th/ | career counselling after 10th nagpur | Career Counselling After 10th in Nagpur | Career Counselling After 10th |
| After 12th | /career-counselling-after-12th/ | career counselling after 12th | Career Counselling After 12th in Nagpur | Career Counselling After 12th |
| NEET / medical | /neet-counselling-nagpur/ | neet counselling nagpur | NEET Counselling in Nagpur: MCC and State CET | NEET Counselling in Nagpur |
| AYUSH (BAMS, BHMS, BUMS) | /ayush-admission-counselling/ | bams admission process in maharashtra | BAMS, BHMS, BUMS Admission Counselling Maharashtra | AYUSH Admission Counselling |
| Physiotherapy (BPTH) | /bpt-admission-counselling/ | bpth admission maharashtra | BPTH and Allied Health Admission Guidance | BPTH Admission Guidance |
| JoSAA | /josaa-counselling/ | josaa counselling | JoSAA Counselling Help for IIT and NIT Admission | JoSAA Counselling |
| Engineering MHT-CET | /mht-cet-counselling/ | mht cet counselling | MHT-CET Engineering Counselling and CAP Rounds | MHT-CET Counselling |
| DMIT | /dmit-test-nagpur/ | dmit test in nagpur | DMIT Test in Nagpur: Report and Counselling | DMIT Test in Nagpur |
| Career DNA | /career-dna-test/ | psychometric test for students | Career DNA Psychometric Test for Students | Career DNA Test |
| Smart Admission Program | /admission-guidance-nagpur/ | college admission guidance nagpur | College Admission Guidance in Nagpur: CKD SAP | College Admission Guidance |
| Law, BBA, MBA, BSc, BCA | /law-bba-mba-bsc-bca-admission/ | bba admission guidance nagpur | Law, BBA, MBA, BSc, BCA Admission Guidance | Admission Guidance |
| School sessions | /school-career-awareness-sessions/ | career awareness session for schools nagpur | Career Awareness Sessions for Schools in Nagpur | School Career Awareness Sessions |
| Online | /online-career-counselling/ | online career counselling india | Online Career Counselling Across India | Online Career Counselling |
| Location / contact | /contact/ (or /location/) | career counselling sitabuldi | Career Ka Dost, Sitabuldi Nagpur: Address and Map | Visit Career Ka Dost in Sitabuldi, Nagpur |
| **Cut-off data hub** | /neet-cutoff-maharashtra/ | bams colleges in nagpur cut off | Maharashtra NEET Cut-off: BAMS, BPT, BHMS by College | Maharashtra NEET Cut-offs by College |

Content standards for every service page:
- 500 to 1,000 words of original, specific content (process, who it is for, documents, timeline, FAQs). Reuse the GBP service description as the opening paragraph.
- City and neighbourhood mentioned naturally (Nagpur, Sitabuldi; Maharashtra where relevant).
- FAQ block (real parent questions) with `FAQPage` schema only if the answers are visible on the page.
- One clear call to action: Call / WhatsApp.
- Internal links: hub to child pages, child pages back to the hub and to the contact page.
- Keep the same wording for service names as on GBP (Section 2.7).

### 7.4 Cut-off and admission-data pages (highest-leverage content)
- One page per course and round: BAMS, BHMS, BUMS, BPT/BPTH, others. Table of **college, category, last allotted AIR/rank, round, year**, with source (Maharashtra State CET Cell) and a "last updated" date.
- Updated after each CAP/Special CAP round. State clearly that the data is from the official selection lists and that counselling is a separate paid service.
- Add a CTA: "Get help choosing colleges from these cut-offs" to the matching counselling page.
- Do not copy official text; present derived data with attribution.

### 7.5 Schema (JSON-LD) for the homepage and contact page

Use `LocalBusiness` (or `ProfessionalService`). **The owner will not fill in placeholders, so Claude Code must resolve them itself:** take the logo and storefront image from the repo's existing assets; take `sameAs` URLs from links already in the site's header or footer (the Instagram handle is @careerkadost); use `geo` and `hasMap` only if the coordinates or the Google Maps listing URL are already in the repo or in an existing embedded map. **If a value cannot be found, omit that property instead of guessing.** **Do not add `AggregateRating` or self-written reviews** (self-serving review markup is not eligible and can look manipulative).

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Career Ka Dost | Career Counselling",
  "url": "https://www.careerkadost.com/",
  "telephone": "+919503821010",
  "email": "careerkadost@gmail.com",
  "image": "REPLACE_WITH_STOREFRONT_PHOTO_URL",
  "logo": "REPLACE_WITH_LOGO_URL",
  "description": "Career counselling and college admission guidance centre in Sitabuldi, Nagpur: after 10th and 12th, NEET, JoSAA, DMIT, admission guidance. English, Hindi and Marathi, in person and online across India.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "2nd Floor, Buty Chambers, Opposite Fortune Mall, Sitabuldi",
    "addressLocality": "Nagpur",
    "addressRegion": "Maharashtra",
    "postalCode": "440012",
    "addressCountry": "IN"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": "REPLACE", "longitude": "REPLACE" },
  "hasMap": "REPLACE_WITH_GOOGLE_MAPS_LISTING_URL",
  "openingHoursSpecification": [
    { "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
      "opens": "10:00", "closes": "18:00" }
  ],
  "areaServed": ["Nagpur","Wardha","Bhandara","Umred","Ramtek","Lakhani","Maharashtra","India"],
  "sameAs": [
    "REPLACE_INSTAGRAM_URL (handle @careerkadost)",
    "REPLACE_LINKEDIN_URL",
    "REPLACE_YOUTUBE_URL",
    "REPLACE_FACEBOOK_URL"
  ],
  "knowsLanguage": ["English","Hindi","Marathi"]
}
```
Also add `Service` schema on each service page (name and description from Section 2.7; provider = the LocalBusiness above) and `BreadcrumbList`. Validate with Google's Rich Results Test.

### 7.6 Technical and on-page checklist
- HTTPS, mobile-first, fast (Core Web Vitals; run a PageSpeed audit).
- `sitemap.xml` and `robots.txt`; submit the sitemap in Google Search Console; verify the property.
- Unique title and meta description per page; one H1 per page; descriptive H2s; image alt text with real descriptions.
- Canonical tags; no duplicate near-identical city pages.
- Link the website from the GBP only to pages that exist; later use the Contact/Location page for the GBP "Website" field? **Keep the homepage on GBP** unless the owner decides otherwise.
- Add UTM tags to GBP links later to measure traffic (optional).
- Embedded map and NAP on the contact page identical to GBP.
- Language: English with light Hindi/Marathi lines where natural. If Hindi/Marathi pages are added, use `hreflang` correctly.

---

## 8. Local SEO beyond the website

### 8.1 Reviews (the one real gap: 140 vs 483)
- Target **10 to 20 genuine reviews a month**; at 15 a month CKD passes 300 by about March 2027.
- Routine: (1) ask verbally at the end of every session, before they stand up; (2) send the review link on WhatsApp the same evening (save it as a quick reply); (3) one follow-up after 3 days, then stop; (4) ask for a sentence about what they came for (NEET, after-10th guidance, etc.); (5) track date, name, service, asked/sent/received in a sheet.
- Reviews with text, recency and steady growth each appear in the top-15 factors.
- A review-reply tool answers within ~2 minutes (per the earlier plan), so replying does not need manual effort.
- **Never buy or fake reviews.** Detection means suspension.
- Template message:
  ```
  Namaste [name], thank you for coming in today.
  If the session helped, could you leave us a Google review?
  It takes one minute and helps other parents find us.
  [review link]
  ```

### 8.2 Citations and directories (NAP identical everywhere)
Pending: Justdial (use `Career Ka Dost - Career Counselling`), Sulekha, IndiaMART, Bing Places, Apple Business Connect. Then Facebook, Instagram, LinkedIn, YouTube bios with the Master NAP. Correct data aggregators and the top industry directories in that order. Allow 60 to 90 days for corrections to propagate.

### 8.3 Local links (2 to 4 a month, sustained)
Chamber of commerce or business association listing; school tie-ups (schools that host CKD sessions can link to the School Career Awareness page); local press on admission-cut-off data; college or coaching-class partnerships; event sponsorship pages. Quality local links raise the prominence gap (currently ~6 referring domains).

### 8.4 Photos and posts
- Photos: 5 real photos now, then ~5 a month (board with Fortune Mall visible, entrance and route to the 2nd floor, reception, counselling room, a session, founder, school sessions with permission). Keep text off photos.
- Posts: light weekly cadence (posts do not move rank but help clicks and calls). Use the post rules below.

### 8.5 Proximity (not directly fixable)
Weak grid points are the south-west (Shankar Nagar, Laxmi Nagar). Reinforce with the contact page, honest service-area configuration, and local citations. Do not create a second GBP or a virtual office address.

---

## 9. Rules and guardrails

### 9.1 Guidelines that carry real penalties
- Business name must match real-world signage; no keyword additions beyond the real name.
- Use the fewest categories that describe the core business.
- One profile per business; no duplicates; physical address must be genuine.
- Do not list hours that are not kept; use special hours for holidays.
- Frequent repeated edits to a verified listing can send it back into review; batch edits and wait.

### 9.2 Content and claims
- No fake urgency ("limited time" without a real end date), no invented "was" prices, no unprovable superlatives ("best", "100% transparent", "scientifically validated"). If a claim is used, keep proof on file.
- "20,000+ students counselled": confirmed true by the owner. Use it on the website in the same wording as the GBP description so both match. Do not inflate it or turn it into other numbers (for example "20,000+ reviews" or a yearly figure).
- Avoid targeting "job" keywords (job-seeker traffic).
- Primary spelling: counselling. Use "counseling" sparingly.

### 9.3 Google Posts and Products
- Post and product text: **no phone numbers, email, URLs/WhatsApp links, social handles**, no "link in bio", no ALL CAPS, minimal emojis, no repeated calls to action. Use the **Call now** button, which dials the profile number.
- Poster images: keep contact details out (the sources disagree on whether numbers inside images are rejected, so the safe approach is to leave them out). Keep text overlay light, use original or own-design images, not stock.
- Offer posts need a real start and end date and clear terms.
- If a post is rejected, save the original, change **one** thing at a time, and do not repost the identical post repeatedly.
- Post lengths: post max 1,500 characters; product name max 58; product description max 1,000; service description max 300; GBP description max 750.

### 9.4 Locked decisions (do not reopen)
- Google/website/social name: `Career Ka Dost | Career Counselling`.
- Primary category: Career guidance service.
- Do not buy Grexa. Do not chase Grexa's keyword checklist as a ranking goal.
- Description wording is final (Section 2.2).
- "Counselling" is the main spelling.
- Signboard will carry "Career Counselling" (owner decision, 8 Nov).
- DMIT: regular price ₹4000, offered at ₹2000 (owner confirmed). "20,000+ students counselled" is confirmed by the owner and may appear on the website exactly as in the GBP description.

---

## 10. Appendix: post captions already written (Update posts, Call now button, no phone in text)

**Dhanteras (Fri 6 Nov 2026), 667 characters:**
```
Happy Dhanteras from Career Ka Dost, Sitabuldi, Nagpur.

May this festival of lights bring prosperity, good fortune and success to your family. The best investment a family can make is in the right guidance, so every student can choose a stream, course and career with clarity.

We offer career counselling in Nagpur for students and parents: guidance after 10th and 12th, NEET and MHT-CET admission counselling, JoSAA, DMIT test and report counselling, and admission guidance for BAMS, BPTH, Law, BBA, MBA, BSc and BCA. Sessions are in English, Hindi or Marathi, at our Sitabuldi office or online across India.

Ask before you decide. Tap Call now to book a session.
```

**Diwali (Sun 8 Nov 2026), with closure dates (skip the Call now button on this one):**
```
Wishing you and your family a very Happy Diwali from Career Ka Dost, Sitabuldi, Nagpur.

May the festival of lights bring happiness, prosperity and good health to every home, and may every student find the right direction for the year ahead.

Our office will be closed on Sunday 8 and Monday 9 November, and we reopen on Tuesday 10 November. Thank you to all the students and parents who trusted us with their career decisions. We look forward to guiding many more families with career counselling in Nagpur and online across India.

Ask before you decide.
```

**DMIT offer post (to redo, Offer type):** full specification and description text are in **C2.3** (title `DMIT Test at ₹2000 with Free Career Counselling`; real end date the owner will honour; no phone, email or link; Call now button; poster `CKD_DMIT_Poster_GBP_safe.png`).

---

## 11. Recommended priority order (90 days)

*Written on 8 Nov: treat the weeks as a sequence from the day the work starts, not as calendar dates.*

**Week 1 (GBP truth + website basics)**
1. Verify and finish Section 4 items 1 to 8 (phone, address spelling, pin, service area, online appointments, signboard; item 6, the Diwali hours, has expired and is skipped).
2. Website: footer NAP on every page; contact page with embedded map and identical NAP; `LocalBusiness` schema; verify Search Console; submit sitemap.
3. Start the review routine (Section 8.1).

**Weeks 2 to 4**
4. Build or fix the top pages: homepage, /career-counselling-nagpur/, /neet-counselling-nagpur/, /josaa-counselling/, /dmit-test-nagpur/, /career-dna-test/, /admission-guidance-nagpur/.
5. Publish the first cut-off data pages (BAMS/BPT) with sources and "last updated" dates.
6. Add products and the corrected posts on GBP, linking products to the new pages.
7. Directories: Justdial, Sulekha, IndiaMART, Bing Places, Apple Business Connect.

**Month 2**
8. Remaining service pages (AYUSH, BPTH, MHT-CET, Law/BBA/MBA/BSc/BCA, school sessions, online).
9. FAQ content from real parent questions; internal linking pass.
10. 2 to 4 local links per month (school tie-ups, chamber, local press).

**Month 3**
11. Update cut-off pages after each CAP round; add JoSAA schedule updates.
12. Review GBP Performance and Search Console: calls, WhatsApp clicks, direction requests, top queries; compare with the 679-interaction baseline noted earlier (period unconfirmed).
13. Re-check the rank grid (a Grexa-style grid centred on the office) and the Maps top 3 for "career counselling near me" to see movement.
14. Early January 2027: year refresh (year-specific wording, domain/hosting renewal, festival hours).

**Success indicators:** reviews reaching 300+ by about March 2027; website indexed with each service page; organic keywords growing beyond 2; JoSAA and cut-off pages ranking; calls and WhatsApp clicks from the GBP rising.

---

## 12. Owner input: none needed from the owner now

Owner answers given on 8 Nov 2026:
- **"20,000+ students counselled":** confirmed true. Same wording on the website as on GBP (Section 9.2).
- **DMIT price:** regular ₹4000, offered at ₹2000. Handled in Section 2.8.
- **Signboard:** "Career Counselling" will be added. Handled in Section 1.

Everything else Claude Code should resolve itself:
- Coordinates, Maps URL, logo, storefront image and social URLs: take them from the repo and the site's existing links; omit any schema property whose value cannot be found (Section 7.5).
- The only later inputs from the owner are the updated cut-off Excel sheets after each CAP round (an ongoing project) and a check of the UNVERIFIED items on the live GBP (Section 4).

---

## 13. Verification checklist for Claude Code (report format)

Return one table with the columns: **Check | Expected | Found on website | Status (Pass / Fail / Needs owner check) | Fix applied**. Fix website mismatches yourself; do not propose changes to the GBP.

| # | Check | Expected |
|---|---|---|
| 1 | Business name wherever shown (header, footer, titles, schema, contact page) | `Career Ka Dost | Career Counselling` |
| 2 | Address text on every page footer and the contact page | `2nd Floor, Buty Chambers, Opposite Fortune Mall, Sitabuldi, Nagpur, Maharashtra 440012` (spelling "Sitabuldi"; PIN 440012; no "Sitaburdi", no "Nagpur, Nagpur", no old address such as "Nirmal Nagari") |
| 3 | Primary phone and `tel:` links | `+91 95038 21010` everywhere. Second number +91 92723 97879 only as an additional number |
| 4 | WhatsApp links | `https://wa.me/919503821010` |
| 5 | Email | careerkadost@gmail.com wherever shown |
| 6 | Website URL form in schema and canonical | `https://www.careerkadost.com/` (https and www) |
| 7 | Hours on contact page and in schema | Mon to Sat 10:00 to 18:00; Sunday closed |
| 8 | `LocalBusiness` JSON-LD present, valid, matches Section 7.5; no `AggregateRating`; omitted properties only where the value was not found | Pass in the Rich Results Test |
| 9 | Service names on the site vs the 15 GBP service names (Section 2.7) | Same wording; each has a page or section |
| 10 | Product/offer names and prices | Section 2.8; DMIT shows ₹4000 regular and ₹2000 offered, same conditions as GBP |
| 11 | Claims | "20,000+ students" wording matches the GBP; no unprovable superlatives ("best", "100% transparent", "scientifically validated") |
| 12 | Spelling | Main spelling "counselling"; "counseling" only sparingly; no "job" keyword targeting |
| 13 | Languages stated | English, Hindi, Marathi |
| 14 | Titles, meta descriptions, H1s | Section 7.2 and 7.3 |
| 15 | Internal links, sitemap.xml, robots.txt, canonicals, duplicate pages | Clean |
| 16 | Core Web Vitals and mobile layout | Report scores; fix website issues |
| 17 | Embedded Google Map on the contact page | Present, points at the Sitabuldi office |
| 18 | Social links in header/footer/schema (Instagram @careerkadost, LinkedIn, YouTube, Facebook) | Present and consistent; flag any that are missing |
| 19 | Cut-off data pages | Source, round and "last updated" shown (Section 7.4) |

**Cannot be verified from code (mark "Needs owner check"):** the live GBP fields marked UNVERIFIED in Section 4, Justdial, Sulekha, IndiaMART, Bing Places, Apple Business Connect, and the social profiles' own bios.

### Starter prompt to paste into Claude Code

```
Read CKD_MASTER_RULES_AND_WORKFLOW.md fully, Parts A, B and C. Treat Sections 1 and 2 as confirmed truth about the business and follow the rules in Parts A and C. Do not suggest changes to the Google Business Profile. Audit this website against the file using the Section 13 checklist and give me the results table. Fix every place where the website disagrees with the GBP facts (name, address, phone, hours, service names, prices, claims, schema). Then continue with the website SEO work in Sections 7 and 11 so that Career Ka Dost ranks at the top in Nagpur. Inspect the existing site first and extend what exists instead of duplicating pages. List anything you cannot verify from code as "needs owner check".
```

---

# PART C. RULES LIBRARY, PLAYBOOKS AND COPY-PASTE TEXT

## C1. Rules cheat sheet

### C1.1 Locked decisions (do not reopen)

| Item | Decision |
|---|---|
| Name on Google, website, Instagram, Facebook, YouTube, LinkedIn | `Career Ka Dost | Career Counselling` |
| Name on Justdial only (pipe rejected) | `Career Ka Dost - Career Counselling`; fallback `Career Ka Dost Career Counselling` |
| Primary category | Career guidance service (the top 3 Maps rivals use the same) |
| Additional categories | Educational consultant; Student career counseling office. A fourth, "Counsellor", was added later; removal is optional and low stakes |
| Main spelling | "counselling" (double L). "counseling" (one L) only sparingly |
| Description | Final text in Section 2.2. Do not edit again |
| Services | 15, all under the primary category (Section 2.7) |
| Products | 5 prepared (Section 2.8) |
| Grexa | Do not buy. Do not chase its issues 01 to 04 |
| Signboard | "Career Counselling" will be added (owner decision) |
| Claims | "20,000+ students counselled" true; DMIT regular ₹4000, offered ₹2000 |
| Review handling | Asking is a habit after every session (not a calendar slot); an AI tool replies to reviews in about 2 minutes (tool name unconfirmed). Do not add a second reply if the tool already answered |
| Tagline "Ask Before You Decide" | Allowed on social platforms, posts and website. **Not** in the Google name or the Google description |

### C1.2 Character limits (verify with Python every time)

| Field | Limit | Current |
|---|---|---|
| GBP description | 750 | 747 |
| GBP post | 1,500 | |
| GBP product name | 58 | |
| GBP product description | 1,000 | 756 to 842 |
| GBP service description | 300 | 198 to 240 |
| Instagram bio | 150 | 135 |
| YouTube **channel** description | 1,000 | 962 |
| YouTube single-video description | 5,000 | |
| LinkedIn tagline | 120 | 105 |
| LinkedIn company overview | 2,000 | 1,440 |
| Facebook intro | about 101 (delete `| Online across India` if too long) | 103 |

### C1.3 Never in the Google name
"Best", "in Nagpur", services (DMIT, NEET, Admission Guidance), exam names, taglines, "Counseling" with one L, phone numbers.

### C1.4 Never anywhere public
"Suggested by ChatGPT", "Trusted by Google", "No. 1", "top", "best", "guaranteed", "100% results", "scientifically validated", "100% transparent", fake or inflated numbers.

### C1.5 Never in the Google description, posts or products
Phone numbers, email, URLs, WhatsApp links, social handles, "link in bio", prices (Update posts and description), "free" (description only), ALL CAPS, repeated calls to action, more than minimal emojis.

### C1.6 Words that attract the wrong searcher (keep out of the profile, posts and website)
job, jobs, vacancy, vacancies, recruitment, hiring, salary, internship, placement agency. (Google Ads negatives: add "career counsellor course", "counsellor training", "become a career counsellor", "diploma in career counselling", "certification", "free pdf", "ppt", "essay", "definition", "wikipedia", "meaning". Ads are optional and only after the profile, reviews and website are strong.)

### C1.7 Edit cadence
Batch edits, then **wait about a week** before further changes to a verified listing. Frequent repeated edits can send it back into review. A stuck edit ("taking longer than expected") is left alone about 48 hours; never resubmit repeatedly. Edits show "pending review, up to one day".

### C1.8 People and privacy
Never reveal a student's marks, rank or college in a public reply. Get permission before showing students' faces in photos or posts. Do not name individual reviewers or clients in reusable templates.

---

## C2. GBP post playbook

### C2.1 Post types
| Type | When | Rules |
|---|---|---|
| **Update** | Default; tips, process explainers, greetings, holiday closures | No prices, no guarantees, no phone. Use the **Call now** button |
| **Offer** | Only a real offer | Real start and end date, clear terms. A price is allowed because it **is** the offer |
| **Event** | A real seminar, workshop or school session | Real date and time |

Common rules: one real or cleaned image, text under 1,500 characters, every post different (never paste the same text twice), any admission date from the official notice only, Call now button instead of a number.

### C2.2 Rejection recovery
1. Keep the original text. 2. Change **one** thing at a time (remove the phone from the text, then the image contact block, then add the end date). 3. Do not repost the identical post repeatedly. 4. Where sources disagree (contact details inside images), take the safe route: leave them out.

### C2.3 DMIT offer post (the one that was rejected; this is the corrected version)

| Field | Value |
|---|---|
| Post type | **Offer** |
| Title | `DMIT Test at ₹2000 with Free Career Counselling` |
| Start | 19 Nov 2026 (the original plan). **The 30 Nov end date has passed (21 Dec).** Use a new start date and a real end date the owner will honour |
| End | **The one blank in this file only the owner can decide**: a real date (for example 31 January 2027, only if it will be honoured) |
| Coupon code, redeem link, terms | Leave empty |
| Button | **Call now** |
| Image | `CKD_DMIT_Poster_GBP_safe.png` (853×1024, contact block cropped, tab label replaced with "DMIT TEST PACKAGE") |

Description (draft; replace `[END DATE]` with the real date; no phone, email or link):

```
DMIT test in Nagpur for students and parents who want to understand a student's natural strengths and learning style before choosing a stream or career.

The package includes a 20+ page DMIT report with brain dominance analysis, learning style identification and a career stream recommendation, a one-to-one counselling session that explains the report, and a parent guidance session. The regular price is ₹4000. The offer price is ₹2000 until [END DATE].

Available at our Sitabuldi office, opposite Fortune Mall, or online, in English, Hindi or Marathi. Tap Call now to book a session.
```

### C2.4 Update-post templates already written
The Dhanteras (6 Nov) and Diwali (8 Nov) posts are in Section 10. Both are now past. Do not reuse them; use the same structure for the next festival or closure: greeting, one line of value, closure and reopening dates if any, "Ask before you decide", Call now button for non-closure posts.

### C2.5 Poster rules (what must not be in a poster used on Google)
Remove: phone numbers, email addresses, Instagram or other social handles, WhatsApp numbers, website text that works as a link, "LIMITED TIME OFFER" style urgency labels without a real end date, stock imagery, heavy text overlays. Keep: the product or offer visual, the logo, and the offer price if it is the offer. Procedure in C4.

---

## C3. GBP product playbook

### C3.1 Rules
- Name ≤ 58 characters, **title case, not ALL CAPS**, keyword-oriented and readable (city included).
- Description ≤ 1,000 characters; aim for 750 to 850; **no phone, email, link or social handle**; no "Title:" preamble from a pasted AI draft.
- Category label from the form: Counselling or Career Tests.
- Price: only DMIT has one. The other four stay blank.
- Landing page URL for all: `https://www.careerkadost.com/` (later each product's own website page, Section 7.3).
- Add the five products **one at a time**; keep the screenshot of each form.

### C3.2 DMIT product: the fix the owner was given
His form showed the name as `DMIT COUNSELLING` in capitals and a description pasted from an AI answer that began "Title: ...". Corrections:

| Field | Value |
|---|---|
| Product name | `DMIT Test and Report Counselling in Nagpur` (42 characters) |
| Category | Career Tests |
| Price | 4000 INR regular; discounted price 2000 INR (valid only while ₹2000 is a real offer) |
| Description | Product 4 text in Section 2.8 (no "Title:" line) |
| Landing page URL | `https://www.careerkadost.com/` |
| Image | `CKD_DMIT_Test_Report_fixed.png` |

### C3.3 Poster files for the five products
Folder `ckd_products_clean/`: `CKD_MedPath_NEET_Counselling.png`, `CKD_JoSAA_Counselling.png`, `CKD_Career_DNA_Test.png`, `CKD_DMIT_Test_Report.png` (and `_fixed.png`), `CKD_Smart_Admission_Program.png`.

---

## C4. Poster and image procedure (how it was done)

1. Start from the original poster the owner sent (PNG, or WhatsApp JPEG).
2. Locate the bottom contact block (phone, email, Instagram, banner) by viewing the image.
3. Crop with Pillow at a y-value that removes the whole block. Crop values used:

| Poster | Crop at y (pixels) |
|---|---|
| MedPath NEET | 1078 |
| JoSAA | 1250 |
| Career DNA Test | 1144 |
| DMIT Test Report | 1228 |
| Smart Admission Program | 1245 |
| DMIT offer poster (WhatsApp source 853×1280) | 1024 |

4. Where a label says "LIMITED TIME OFFER", replace it with a neutral label ("DMIT TEST PACKAGE", font InterDisplay-Bold) drawn over the same tab colour.
5. **Verify by eye**: build a contact sheet and look at the edge strip along the crop line. The first DMIT crop at y=1034 left a sliver of the phone number; the fix was y=1024. Never trust a crop you have not looked at.
6. Save as PNG without optimisation. Deliver the file with a one-line note.
7. Photos on GBP itself are different: use **real phone photos**, not designed graphics (board with Fortune Mall visible, entrance and route to the 2nd floor, reception, counselling room, a session, founder). Keep text off photos.

---

## C5. Review handling

### C5.1 Asking (habit, not a calendar slot)
1. At the end of every session, ask verbally before they stand up. 2. Send the review link by WhatsApp the same evening (saved quick reply). 3. One reminder after about 3 days, then stop. 4. Ask them to mention which service they used, in their own words. 5. Track date, name, service, asked, sent and received in a sheet. 6. Send to **everyone**, not only happy clients. 7. Target **10 to 20 genuine reviews a month** (140 against the strongest rival's 483 is the one real gap). 8. Nothing offered in return.

English request:
```
Hello [Name], thank you for trusting Career Ka Dost with your [service, e.g. NEET counselling]. If our guidance was useful, would you share your honest experience on Google? You can mention the service you used and how the session went. Your feedback helps other students and parents. Review link: [paste link]
```
Hinglish request:
```
Namaste [Name] ji, Career Ka Dost par [service, jaise NEET counselling] ke liye bharosa karne ka shukriya. Agar aapko hamari guidance helpful lagi ho, to kripya 1 minute nikaal kar Google par apna honest review likhiye. Review mein bataiye ki aap kis service ke liye aaye the aur aapka experience kaisa raha. Isse aur students aur parents ko sahi decision lene mein madad milegi. Review link: [paste link]
```
Reminder (once):
```
Hello [Name], a quick reminder: if you found your session with Career Ka Dost useful, we would be grateful for your honest feedback on Google. Review link: [paste link]. Thank you!
```

### C5.2 Replying
Keep replies short. **No phone number, link or keyword list** in a reply. Use the service name naturally. Never reveal marks, rank or college.

Positive:
```
Thank you, [Name], for your kind words and for trusting us with your [service]. We wish you all the best for your studies and career. If you or someone you know needs guidance, we are here at Sitabuldi, Nagpur and online. Team Career Ka Dost
```
Negative or neutral:
```
Thank you for your feedback, [Name]. We are sorry the experience did not meet your expectations and we would like to understand what happened and put it right. Please message us through the WhatsApp button on our profile so we can speak with you. Team Career Ka Dost
```
Five-star rating with no text (English):
```
Thank you for your 5-star rating, [Name]. We are glad we could guide you and your family, and we are always here if you have more questions about the next steps. Wishing you all the best.
```
Five-star rating with no text (Hinglish):
```
Aapke 5-star rating ke liye bahut dhanyavaad, [Name] ji. Hamein khushi hai ki hum aapki aur aapke parivar ki madad kar paaye. Aage koi bhi sawal ho to zarur poochiye. Aapke liye bahut shubhkamnayein.
```

### C5.3 A 5-star review with no text and a reviewer with "0 reviews, 0 photos"
Normal for a real new Google user; not a warning sign. If the owner recognises the client, leave it and reply. If he does not recognise the person at all, explain how to flag it (Report review) but do not argue publicly. A star rating with no text counts toward the total and average; reviews with text count for more. One optional, polite, **non-incentivised** WhatsApp message, sent once:

```
Namaste [Name] ji, thank you for the 5-star rating. If you have a minute, could you add a line about what you came to us for, for example NEET counselling or guidance after 10th? It helps other parents find us.
```

### C5.4 Fake, spam or competitor reviews
Use "Report review" in GBP, keep screenshots, do not argue publicly. Never buy, fake or incentivise reviews: detection means suspension.

---

## C6. Platform text library (final text, copy-paste)

**One message everywhere.** Keyword order on every platform: (1) career counselling, (2) Nagpur / Sitabuldi, (3) NEET, JoSAA, MHT-CET, DMIT, BAMS, (4) online across India. Always `Career Ka Dost | Career Counselling`, "counselling" with two Ls, "Sitabuldi, Nagpur", the same phone and WhatsApp. Never "best", "free", "No. 1", "trusted", guarantees.

**Short (141 characters)**
```
Career counselling & admission guidance in Nagpur: after 10th/12th, NEET, JoSAA, MHT-CET, DMIT, BAMS. Online across India. Sitabuldi, Nagpur.
```

**Medium (254 characters; Facebook description, Justdial, Sulekha, IndiaMART, Bing, Apple)**
```
Career Ka Dost is a career counselling and college admission guidance centre in Sitabuldi, Nagpur. Career counsellors help students and parents with career guidance after 10th and 12th, NEET, JoSAA, MHT-CET, DMIT and BAMS admissions. Online across India.
```

**Instagram (done).** Name `Career Ka Dost | Career Counselling`; username `careerkadost`. Bio (135 characters; limit 150):
```
🎓 Career Counselling & Admissions
📚 NEET • Engineering • DMIT
🌐 Online across India
📍 Sitabuldi, Nagpur | 📞 9503821010
📅 Book a Session
```
Links: Website `https://www.careerkadost.com/`, YouTube, plus `https://wa.me/919503821010`. Business address (Edit profile → Contact options): `2nd Floor, Buty Chambers, Opposite Fortune Mall, Sitabuldi, Nagpur, Maharashtra 440012`. Earlier draft bios (with BAMS, JoSAA and "Admission Guidance") were replaced by the user's own final bio above; Instagram searches the name field far more than the bio.

**Facebook (instructions given).** Page name `Career Ka Dost | Career Counselling`; username `careerkadost` if available; category closest to Educational consultant or Career counselling. Intro (about 103 characters; delete `| Online across India` if too long):
```
Career counselling & admissions in Sitabuldi, Nagpur | NEET, JoSAA, MHT-CET, DMIT | Online across India
```
Description: the Medium text in 28.5. Phone `+91 95038 21010`; email `careerkadost@gmail.com`; website `https://www.careerkadost.com/`; WhatsApp `https://wa.me/919503821010`; address as above; hours Monday–Saturday 10:00–18:00, Sunday closed. Facebook only receives cross-posts, so do not spend long on it.

**YouTube (description pasted).** Name `Career Ka Dost | Career Counselling`, handle `@careerkadost`. The channel description limit is **1,000 characters** (5,000 is the limit for a single video description). English only (user's instruction). Final description (962 characters):
```
Career Ka Dost | Career Counselling in Nagpur: career counsellors for students and parents. NEET, JoSAA, MHT-CET, DMIT and college admission guidance, online across India.

Get help with:
• Career guidance and career options after 10th and 12th
• NEET and MCC counselling (MBBS, BDS, BAMS, BHMS)
• MHT-CET, JoSAA and CAP round counselling for engineering
• BPTH physiotherapy and allied health admissions
• Law, BBA, MBA, BSc and BCA admission guidance
• DMIT test and psychometric career assessment
• College selection and scholarship information

Looking for a career counsellor near you in Nagpur? Visit our Sitabuldi office or book an online session. Sessions in English, Hindi and Marathi.

📍 2nd Floor, Buty Chambers, Opposite Fortune Mall, Sitabuldi, Nagpur 440012
📞 +91 95038 21010 | WhatsApp: https://wa.me/919503821010
🌐 https://www.careerkadost.com/
📧 careerkadost@gmail.com

Ask Before You Decide. Subscribe for career guidance and admission updates.
```
Other YouTube items given to the user:
- **Links:** Book on WhatsApp `https://wa.me/919503821010`; Website; Instagram `https://www.instagram.com/careerkadost/` (Instagram was missing on 17 Oct). Contact email `careerkadost@gmail.com`.
- **Upload defaults** (Settings → Upload defaults): category Education; default description = contact block below (matches the user's existing rule of putting the contact block at the end of each video description); leave default tags empty, because the user's YouTube standard starts each video's tags with that video's own keyword.
```
📞 +91 95038 21010 | 💬 WhatsApp: https://wa.me/919503821010
📧 careerkadost@gmail.com
🌐 https://www.careerkadost.com/
📍 Career Ka Dost | Career Counselling, 2nd Floor, Buty Chambers, Opposite Fortune Mall, Sitabuldi, Nagpur, Maharashtra 440012
📸 Instagram: https://www.instagram.com/careerkadost/
```
- **Channel keywords** (Settings → Channel → Basic info; small effect): career counselling nagpur, career counsellor nagpur, career guidance, NEET counselling, JoSAA counselling, MHT-CET counselling, DMIT test, BAMS admission, college admission guidance, career after 12th. Country India.
- **Playlists (keyword names):** Career Guidance After 10th and 12th; NEET and MCC Counselling; MHT-CET, JoSAA and CAP Round Counselling; BAMS, BHMS and Allied Health Admissions; DMIT and Career Assessment; Admission Updates and Notices (Daily Scoop); Student Success Stories; School Career Awareness Sessions. Start each playlist description with the main phrase.
- **Banner text (centre safe area):** `Career Counselling | NEET • JoSAA • MHT-CET • DMIT | Sitabuldi, Nagpur`. Profile picture: the logo, square.
- **Home tab:** a 30–60 second channel trailer saying "career counselling in Nagpur"; featured sections NEET and MCC, MHT-CET, JoSAA, Career After 10th and 12th, Student Success Stories.
- **Captions:** upload or correct on key videos (YouTube indexes them).
- **Google link-up:** in GBP Edit profile → Contact → Social profiles, add the YouTube and Instagram links.
- The user's video title and description rules are in the project (youtube-seo-standards); do not override them: title 70–80 characters, description 1,000–1,200 characters with a contact block at the end, 10–15 tags near 480 characters, 3–5 hashtags.

**LinkedIn (mostly done).** Company ID 102308473. Name `Career Ka Dost | Career Counselling` (35 of 100). Tagline: the user chose his own wording (105 characters; limit 120):
```
Career counselling & college admission guidance in Nagpur | NEET, Engineering, DMIT | Online across India
```
(The assistant's version, 108 characters, was `Career counselling & college admission guidance in Nagpur | NEET, JoSAA, MHT-CET, DMIT | Online across India`; the user's replaces it. JoSAA and MHT-CET stay in the Overview and specialties.)
Overview / description (1440 characters; limit 2,000; skill development line comes from the brochure's "5,000+ youth trained in soft skills and placement readiness"; the old "internships" line was dropped because it cannot be confirmed). The old Overview opened "Your Trusted Career & Education Guidance Partner"; "Trusted" was removed as self-praise:
```
Career Ka Dost | Career Counselling is a career counselling and college admission guidance centre in Sitabuldi, Nagpur, opposite Fortune Mall. Founded in 2023 by Bharat Rai, who has counselled 20,000+ students across India, we help students, parents and young professionals choose the right career, course and college with clarity, not confusion or pressure.

What we help with:
🎯 Career guidance and career counselling after 10th and 12th: explore career paths based on your interests, strengths and goals.
🩺 NEET and MCC counselling: MBBS, BDS, BAMS and BHMS admissions through MCC and Maharashtra state rounds.
⚙️ Engineering counselling: MHT-CET, JoSAA and CAP round choice filling and college selection.
🧠 DMIT test and report counselling, linked to practical career options.
🎓 Admission guidance: physiotherapy (BPTH), paramedical, Law, BBA, MBA, BSc and BCA courses.
🏫 Career awareness sessions for schools.
💡 Skill development: soft skills and placement readiness training.

How we work:
We listen. We understand. We guide. Every session starts with the student's interests, marks and goals and ends with clear next steps. Sessions are available in English, Hindi and Marathi, online across India and in person at our Sitabuldi, Nagpur office.

Ask Before You Decide.

📍 2nd Floor, Buty Chambers, Opposite Fortune Mall, Sitabuldi, Nagpur, Maharashtra 440012
📞 +91 95038 21010
🌐 https://www.careerkadost.com/
📧 careerkadost@gmail.com
```
Still to do on LinkedIn: **Locations tab** (Street `2nd Floor, Buty Chambers, Opposite Fortune Mall`; Apt/suite `Sitabuldi`; City `Nagpur`; State `Maharashtra`; ZIP `440012`; location name Headquarters); **public URL** `careerkadost` (or `career-ka-dost`); **Buttons** tab: Contact us → `https://wa.me/919503821010`; **Details** tab: website `https://www.careerkadost.com/`, industry closest to Professional Training and Coaching or Education, company size as true, specialties:
```
Career Counselling, Career Guidance, NEET Counselling, MHT-CET Counselling, JoSAA Counselling, DMIT, College Admission Guidance, Admission Consultant, Online Career Counselling, Psychometric Assessment
```
Banner text: same as YouTube. Optional: Bharat Rai's personal profile (https://www.linkedin.com/in/bharat-rai-803428b0/, headline "Bharat Rai - Career Ka Dost") should show current role `Founder, Career Ka Dost | Career Counselling` linked to the Company Page. LinkedIn blocks automated reading, so nothing on LinkedIn was verified from outside; all LinkedIn status above comes from the user's pasted edit screens. Ignore the Premium trial and testimonial prompts.

---

## C7. Where to click in the Google Business Profile (field map)

Sign in with the Google account that owns the profile, search `Career Ka Dost` on Google or Maps (or open the Business Profile manager). The dashboard shortcuts seen in the owner's screenshots: **Edit profile, Read reviews, Photos, Posts, Performance, Advertise, Edit products, Edit services, Bookings, Ask for reviews.** If a menu looks different, the owner's screenshot decides.

| Job | Where | What to enter |
|---|---|---|
| Business name | Edit profile, Business information | `Career Ka Dost | Career Counselling` |
| Categories | Edit profile, Business information | Section 2.1 |
| Address | Edit profile, Business information, Location | `2nd Floor, Buty Chambers, Opposite Fortune Mall, Sitabuldi, Nagpur, Maharashtra 440012`. Also check the map pin |
| Service area | Edit profile, Business information, Service area | Nagpur, Wardha, Bhandara, Umred, Ramtek, Lakhani |
| Hours and special hours | Edit profile, Business information, Hours | Mon to Sat 10:00 to 18:00, Sunday closed; special hours only for real closures |
| Phones | Edit profile, Contact | Primary +91 95038 21010; additional +91 92723 97879 |
| Website, chat, appointment link | Edit profile, Contact | `https://www.careerkadost.com/`; chat `https://wa.me/919503821010`; appointment link same wa.me |
| Attributes | Edit profile, More | Online appointments **On**; on-site services; languages |
| Services | Edit services | 15 services, under the primary category (Section 2.7) |
| Products | Edit products | Add product (C3) |
| Posts | Posts, Add update or Offer | C2 |
| Photos | Photos | Real phone photos (C4 step 7) |
| Social profiles | Edit profile, Contact, Social profiles | YouTube and Instagram links |
| Reviews | Read reviews / Ask for reviews | C5 |

---

## C8. What is time-sensitive (status on 21 Dec 2026)

**Nothing on the live GBP has been confirmed since 19 Nov 2026.** The first move in the next session with the owner is one fresh set of screenshots: Business information, Services, Products, Posts, Reviews count. Then update Section 3 and Section 4.

| Item | Status on 21 Dec |
|---|---|
| DMIT offer post | Corrected post prepared (C2.3). Publish status unknown. The 30 Nov end date has passed; the owner must give a new real end date, or drop the offer and the 4000/2000 pricing together |
| DMIT product with the 4000/2000 prices | Fix given (C3.2). Publish status unknown |
| Other 4 products | Prepared; add status unknown |
| Dhanteras and Diwali posts and Diwali special hours | **Past. Skip.** (Diwali closure was 8 to 9 Nov, reopening 10 Nov) |
| Year-end special hours (Christmas, New Year) | Only if the office will actually be closed. Owner decision; do not assume |
| Primary phone, address spelling "Sitabuldi", service area (6), Online appointments, appointment link, Counsellor category | **UNVERIFIED** (Section 4) |
| Photos (5 real) and the signboard with "Career Counselling" | Not confirmed |
| Review count | 138 (13 Oct), 140 (19 Oct), about 140 (late Nov). Needs a fresh number and the count of reviews added in the last 30 days |
| Website | Never audited. DA about 4, about 6 referring domains, about 2 ranking keywords, effectively zero organic traffic (Ubersuggest, Nov 2026) |
| Directories | Justdial, Sulekha, IndiaMART, Bing Places, Apple Business Connect pending; LinkedIn ZIP (should be 440012) and YouTube Instagram link to fix |
| Year refresh | **Mon 4 Jan 2027**: update year-specific wording, domain and hosting renewal, confirm the "20,000+" claim still stands, plan festival hours |
| Quarterly audit | **Wed 20 Jan 2027** (then the third Wednesday of Apr, Jul, Oct) |

### Maintenance rhythm (condensed; later guidance wins)
Posts do not move rank (Whitespark 2026); they help clicks and calls. **One light post a week is enough**; two if time allows. Weekly: Monday log the rank check and Performance numbers (calls, directions, website clicks, messages); photos Tuesday and Friday (2 to 3 real photos); Saturday prepare the next post and check any official dates. Monthly rotation on the first four Wednesdays: services, products and hours; website page or FAQ; competitor watch (Know Your Talent, Career Domain, Z Edge, Sanjeevani, Creative Career Counselling; public information only); citations and NAP check. Last Saturday: monthly report against the baseline of 679 interactions (period unconfirmed).

Seasonal focus changes every year; **always verify dates on the official notice** (MAHACET, AACCC, MCC, JoSAA) before posting.

---

## C9. Reading his messages, and the timeline of this chat

### C9.1 Typos and shorthand
| He wrote | Meant |
|---|---|
| "n" | and |
| "counseeling", "carrer conseling" | counselling (use double L) |
| "guidence" | guidance |
| "ngapur" | Nagpur |
| "gbp" | Google Business Profile |
| "prodcts" | products |
| "give me excat what to put" | give literal field values to paste |
| "reseacher", "reserch" | research |
| "NAP COSIENTY" | NAP consistency |
| "done" | He believes it is done; check against the next screenshot |
| "next" | Go to the next step |
| "crop all" | Crop every poster as in C4 |

### C9.2 Timeline
| Date | What happened |
|---|---|
| 13 Oct | Dashboard audit; Ubersuggest and competitor check; CKD found #1 for two local queries; fixes recommended |
| 14 Oct | Google business name changed to the final name |
| 17 to 18 Oct | Services moved under the primary category; platform texts (Instagram, Facebook, YouTube, LinkedIn) finalised; maintenance calendar written |
| 13 to 19 Oct | Grexa comparison: rivals ranking higher 5 to 1, average grid rank 5.6 to 1.7, reviews 138 to 140 |
| 20 Oct | Dussehra special hours (10:00 to 14:30) |
| Late Oct to early Nov (exact dates not recorded) | Grexa items sorted; three keyword services added; primary category confirmed; deep local-SEO research; GBP audit from a pasted profile dump; first DMIT offer post rejected; poster rules explained; Dhanteras and Diwali posts written; 5 products prepared with 1,000-character descriptions; posters cropped |
| 8 Nov | Handoff to Claude Code written; owner confirmed "20,000+", DMIT ₹4000/₹2000, signboard to add "Career Counselling"; instruction changed to **verify, do not redesign** |
| 19 Nov | DMIT poster cleaned (label replaced, contact block cropped at y=1024); DMIT product fix and where-to-post given; a 5-star no-text review answered |
| 21 Dec | This master file |

### C9.3 What the owner wants to see at the end of a job
The file or the exact text, one line saying what it is, and one real next step. No recap of the steps.
