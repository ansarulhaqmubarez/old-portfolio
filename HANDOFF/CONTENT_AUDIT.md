# CONTENT AUDIT (data/content.js on main, read 2026-11-29)

Compared with `OWNER_DATA.md`. Nothing was changed or deleted. Every item below waits for the owner's answer (confirm / remove / not sure).
Rule: items stay as they are until he answers. Do not add new records.

## 1. Education (4 entries, `SITE.education`, shown on About, CV, Education)
1. Kabul University, audio-visual arts (cinema), "Semester 6, year 3"
2. Salam University, computer science, "Semester 3, year 2"
3. Afghanistan Open University (online), computer science, "Semester 1, year 1"
4. University of the People (online), computer science, "Semester 1"
Note: earlier project notes listed "Islamic Azad University" instead of entry 3. The two sources disagree. The owner says formal education is not yet completed/verified.

## 2. Work experience (2 entries, `SITE.experience`, now shown on the home page since v209 and on the CV)
1. AlifBa Educational Center, graphic designer and video editor, 2023 to 2024. (A work certificate for this exists in certs: c43.)
2. Academy Baitul Hamd, graphic designer and educational filmmaker, 2024 to 2025. (No work certificate for this in certs. Only c27, a grade-12 diploma issued by the same academy.)
The owner says work history is not completed. These two are public right now.

## 3. Certificates (44 entries, `SITE.certs`, each with `img:true`)
- None of the 4 certificates the owner just confirmed is in the list: IBM Introduction to HTML, CSS & JavaScript; Google Introduction to AI; Google Foundations of Cybersecurity; CalArts Fundamentals of Graphic Design. (Closest: c15 "AI Fundamentals", Google on Coursera, which is a different title.)
- The list holds 44 other items (technology/design/film from HP LIFE, atingi, Mindluster, Saylor, Google/Coursera, HubSpot, EF SET and others, plus many community/religious-education certificates and plaques). The owner did not mention them in his answer.
- "44" also appears in the home hero and stats.
Open question: are the 44 existing items real documents he wants shown (they have scans), and should the 4 new ones be added (he must supply image or PDF, date and issuer link)?

## 4. Sample (fake) content still public
- 6 projects `p1` to `p6`, all `sample:true`, empty (no real year, tools or video). They are the "Featured work" on the home page and the portfolio/case-study pages.
- 3 courses `k1` to `k3` (Video editing basics, Graphic design basics, Python), `sample:true`, with invented lesson lists.
- Banner `b2` says "A few sample projects... Real work will replace them."
- Top banner says "Preview: items marked Sample are not real records."
The new brief says: no invented course data. These must be hidden or replaced by real data.

## 5. Messages that contradict "Coming soon / students off"
- Home hero (`cc.title`, `cc.cta1`): "Welcome to CineCode Academy", "Begin multi-dimensional learning".
- UI strings: `stStart` "Start learning", `stPortal` "Student Portal", `nCourses`, `pc2D` ("Sign-up and exams go live once the server is connected").
- Header/home still link sign-in and academy CTAs.

## 6. Other facts to check
- `domain` is `https://delicate-frost-e2d6.cinecode.workers.dev` (comment says "replace with the real domain"). Not verified live.
- Pashto: `ui.ps` is a starter translation ("review by a native speaker recommended"). Owner wants Pashto off: keep the strings but do not offer the language.
- Social links, 2 emails, 3 phones are filled (owner chose to show phones). Fine.
- Library: 81 third-party links, labelled third-party. Fine. Links not individually verified.
- Gallery: about 84 design images (owner's own files). Fine unless he says otherwise.

## 7. Owner checklist (Persian, short) to ask him
1. Education: which of the 4 are real and current? 2. Work: AlifBa and Baitul Hamd, confirm dates and wording? 3. Certificates: are the 44 existing ones real? Send images/PDF + dates for the 4 new ones. 4. Sample projects and sample courses: hide until real? 5. Remove "Start learning" and "Student Portal" texts while the academy is Coming soon?
