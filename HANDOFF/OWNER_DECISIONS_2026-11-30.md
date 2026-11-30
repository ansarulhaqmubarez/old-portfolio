# OWNER DECISIONS, 2026-11-30 (authoritative, answers to CONTENT_AUDIT.md section 7)

Overrides `OWNER_DATA.md` where they differ. Read with `MASTER_BRIEF_V3.md`.
General rule from the owner: **do not delete anything without his permission. Move unverified items out of public view temporarily, and report every step.**

## 1. Hide from public view (keep all data)
| Item | Decision |
|---|---|
| Education (4 entries) | Hide everywhere (About, CV, Education page/section, search, stats). Keep data. Owner: "not sure", will confirm later. |
| Work experience (AlifBa 2023-2024, Academy Baitul Hamd 2024-2025) | Hide everywhere, including the home-page timeline added in v209 and the CV. Keep data. |
| The 44 existing certificates | Hide from public view. Keep the full list for his review (do not delete). The "44 certificates" number must disappear from the hero and stats. |
| 6 sample projects p1 to p6 | Hide. Keep data. Only real, confirmed projects may appear in the portfolio. |
| 3 sample courses k1 to k3 | Hide. Keep data. |
| "Start learning" and "Student Portal" text | Remove from menus and the hero. Student sign-up, sign-in and dashboard hidden and disabled; keep all code, tables and files for later (`students_enabled=false`). |

How to hide without losing data (suggested, test it): move the items to a parked object (for example `window.SITE_PARKED = { education, experience, certs, projects, courses }` in `data/parked.js`, not loaded by pages) and set the public arrays to `[]`. Git history also keeps everything. Then make sure every page that reads those arrays copes with an empty list (hide the section, no console error, no broken counters, no empty headings): home, About, CV, certificates, education, experience, portfolio, works, case studies, search index, stats strip, directory/timeline, sitemap. If an empty array breaks something, fix the renderer.
Write the parked list to `HANDOFF/PARKED_CONTENT.md` too (readable, for the owner's review), grouped as above.

## 2. Add (confirmed by the owner)
Four certificates may be shown. Add them only with the data below. Do NOT invent dates, links, images or platform names.
| Title | Issuer | Date | Image/PDF | Verify link |
|---|---|---|---|---|
| Introduction to HTML, CSS, & JavaScript | IBM | 26 November 2026 | waiting for the original file | empty |
| Introduction to AI | Google | 27 November 2026 | waiting for the original file | empty |
| Cybersecurity (owner's wording; earlier he wrote "Foundations of Cybersecurity". Use the exact title from the file when it arrives) | Google | empty | waiting | empty |
| Fundamentals of Graphic Design | CalArts | empty | waiting | empty |
Until a file arrives, render each as a text card without an image (no broken image, no placeholder certificate picture). Keep date and link fields empty, they stay hidden. Suggested ids: c45 to c48, `img:false`.

## 3. Academy and students
- Academy page = "Coming soon" only. Four confirmed topics, shown as text, no courses, no lessons, no enrol, no payment: **Web and programming, Graphic design, AI, Cybersecurity**.
- Hero: remove "Begin multi-dimensional learning" style CTAs. Use the portfolio and contact CTAs from `MASTER_BRIEF_V3.md`.
- Banner b1 ("A free academy, coming soon") may stay. Banner b2 (sample projects) must go with the samples.
- Sample banner "Preview: items marked Sample are not real records" disappears once no sample items remain.

## 4. Order of work and reporting
1. Parking mechanism + empty-list safety on every page (screenshots before and after, console clean).
2. Hide the student CTAs and links; Coming soon academy page with the four topics.
3. Add the four certificates as text cards (later with images).
4. Remove sample-related banners/labels; update stats strip (show only real counts, zero shown as zero).
5. Short Persian report to the owner after each step: what changed, files, tests done, what is still open. Then wait for his approval before the next step.
Do not touch the domain/canonical (still undecided). Pashto stays off.
