# CineCode Academy: page-by-page design blueprint

Written by the chat Claude (GitHub connector, no browser). For the Claude Code session that owns the inner pages (see `REDESIGN_V2.md` section 5).
Everything here uses tokens and classes that already exist in `assets/css/brand2.css` (v205): `--s-1..10`, `--t-xs..4xl`, `--r-sm/md/lg`, `--sh-1/2/3`, `.b-container`, `.b-section`, `.b-eyebrow`, `.b-h1/2/3`, `.b-lead`, `.b-card`, `.b-btn(-primary|-secondary|-ghost|-lg|-sm)`, `.b-badge(.film|.design|.code)`, `.b-chip-icon`, `.b-tabs`, `.b-alert`, `.b-field`, `.b-grid`.
Own pictures are in `assets/img/art/` (see its README): `course-film|design|code|generic.svg`, `art-404.svg`, `art-empty.svg`, `art-auth.svg`, `dawn-bg.svg`.
Nothing here is tested in a browser. Verify every item with screenshots (390, 768, 1280; light and dark; Persian RTL and English LTR).

## 0. Rules for every page
- Frame: `main.page` (1180px, side padding clamp(16px,4vw,32px)). Order: breadcrumb, eyebrow (small, brand colour), h1 (`--t-3xl`), lead paragraph (max 62ch), content sections.
- Section spacing: `--s-8` mobile, `--s-9` desktop between sections. Cards padding `--s-5`. Grid gap `--s-5`.
- One primary button per view (`.b-btn-primary`). Secondary = `.b-btn-secondary`. Links inside text = brand colour, underlined on hover.
- Discipline colour is a label, never a background: film = apricot, design = rose, code = mint. Use `.b-badge.film|design|code` and `.b-chip-icon.film|design|code`. Everything else uses brand blue or neutral.
- Every list has three states: loading (skeleton bars, no spinner wall), empty (`art-empty.svg` + one sentence + one button), error (`.b-alert` + retry button). Never show a blank area.
- Icons: one local sprite, 20px, stroke 2px, `aria-hidden` unless it is the only label. Directional icons (arrow, chevron) flip in RTL (`.ico-dir`).
- Motion: reveal on scroll (opacity + 12px rise, 300ms), card hover lift 4px, tab change fade. Nothing loops. Respect reduced motion.
- Tap targets 44px (48px on mobile for primary actions). Focus ring 3px brand at 35%.
- Text: only facts that are true. If data is missing show nothing or "Sample" (labelled). Zero is shown as zero.
- Dark mode: same layout, tokens swap. No pure black, no neon. Check every page.

## 1. academy.html (course catalogue)
Purpose: find a course in 10 seconds and start.
1. Hero strip (not a giant hero): eyebrow "Academy", h1, one-line lead, search field (`.b-field`) on the right. No decorative blobs.
2. Filter row: `.b-tabs` for category (All, Film, Design, Code) + level select + sort select. On mobile tabs scroll horizontally, selects stack. Result count text ("3 courses") with `aria-live=polite`.
3. Course grid `.b-grid` (min 300px). Card anatomy, top to bottom: cover (16:10, uses `course-film|design|code.svg` by category, `course-generic.svg` fallback, lazy), badge row (category badge, level badge, "Opens soon" badge if not open), title (h3, 2 lines max), one-line summary, meta row (lessons count, hours, language), progress bar only if the user is enrolled, footer: price/"Free" on one side, one action on the other ("View course" / "Continue" / "Notify me" for coming-soon).
4. Promo band (existing `.ac-promo`): "Certificate on completion" with link to certificate verify. One band only.
5. Empty search result: `art-empty.svg`, "No course matches", button "Clear filters".
Done when: grid is 1/2/3 columns at 390/768/1280, cards equal height, focus order is search, tabs, selects, cards.

## 2. course.html (course page and learning view)
Two modes: overview (not enrolled) and learning (enrolled).
Overview: breadcrumb; two columns on desktop (content 2/3, sticky summary card 1/3), single column on mobile with the summary card first.
- Left: cover, h1, badges, lead, "What you will learn" (2-column checklist, 4 to 6 items), syllabus accordion (lesson title, duration, locked/free icon), instructor card (photo, name, 2 lines, link to about), certificate preview ("Sample" label), FAQ (3 questions).
- Right sticky card: price/Free, primary "Enrol", secondary "Share", facts list (lessons, hours, level, language, certificate), exam rule line (pass mark, attempts).
Learning view: top bar with course title, progress ring + percent, "Next lesson" button. Left sidebar (collapsible drawer on mobile): lessons as numbered list with state icons (done, current, locked), sticky. Main: video (16:9, rounded, poster), lesson title, tabs (Overview, Notes, Resources), previous/next buttons at the bottom. Completion banner (mint `.b-alert.ok`) when 100%, with "Take the exam" primary button.
Done when: current lesson is visible in the list without scrolling, keyboard can reach player controls, progress updates after a lesson.

## 3. auth.html (sign in / register / reset)
Layout: two columns on desktop (form card 480px, art side with `art-auth.svg` over `dawn-bg.svg`), form only on mobile (hide art below 900px).
- Tabs `.b-tabs` Sign in / Register. Fields with visible labels (not placeholders only), show/hide password button (44px), inline validation text under each field, one primary full-width button.
- Social sign-in buttons (Google, GitHub) only when the owner has enabled them; hidden otherwise (no dead buttons).
- Under the form: "Forgot password?" link, terms/privacy line, a language switch. No bottom dock, no cookie box overlap.
- States: loading (button shows progress, disabled), error (`.b-alert` above the form, `role=alert`), success (check icon and next step text).
Done when: errors are readable, autofill works, tab order is logical, RTL fields align right with LTR email/password text direction (`dir=ltr` on those inputs).

## 4. account.html (student dashboard)
Top: greeting with name, "Continue learning" card (last course, progress, one button). Row of 3 to 4 stat cards (enrolled, lessons done, certificates, streak only if tracked). Sections:
1. My courses: list cards with progress bars and next lesson.
2. Certificates: grid of small certificate cards (title, date, code, Verify, Download).
3. Notifications: compact list (bell icon items) with "mark all read".
4. Profile and security: form card (name, country, language), password change, sign out. Keep each section in a card, anchor links in a left sub-nav on desktop (sticky), accordion on mobile.
Empty states: no courses = `art-empty.svg` + "Browse courses". Numbers animate once (count-up, 700ms), not on every render.
Done when: the page is usable with zero data and with 20 courses, tables become cards on mobile.

## 5. resources.html (library, about 850 items)
This is the largest page. Needs a real information structure.
1. Top: search (debounced 200ms), category chips (scroll on mobile), type filter (Article, Video, Tool, Book), sort (Newest, A-Z).
2. Results count + "Clear filters". Pagination: "Load more" button (24 per page) with count "24 of 850", never infinite scroll.
3. Item card: small icon chip by type, title (2 lines), source domain, one-line note, "Open" link (`rel=noopener`). List view toggle for dense scanning.
4. Sticky filter bar on desktop. On mobile filters open in a bottom sheet.
5. Empty/no result: `art-empty.svg`.
Performance: render only the visible page, keep the data in one JSON, use `content-visibility:auto`. Done when: first paint under 1s on a mid phone, filters respond instantly, URL keeps the filter state (`?q=&cat=`).

## 6. certificates.html and verify.html
certificates.html: owner's own certificates, titled "My certificates" (NOT academy certificates). Grid of cards: issuer logo/name, title, date, "Open" (image or PDF). Filter by issuer or year. Sample label if demo.
verify.html: centred card. One field (code), one button, result states: valid (mint alert with name, course, date, "Completion certificate, not a degree"), not found (rose alert), revoked (apricot alert). Show a certificate preview only when valid. Add share buttons only after a valid result.

## 7. services.html (12,800px long: split it)
Replace the long scroll with: intro, `.b-tabs` or a 3-card chooser (Film and editing, Graphic design and branding, Web and code). Selecting one shows that service's block: what is included (checklist), process (4 steps, horizontal on desktop), example work (3 thumbnails from real projects), price note or "Ask for a quote", one CTA to contact. Below: FAQ accordion (5 questions), one contact band. Each block gets its own anchor (`#film`, `#design`, `#web`).
Done when: page height under 3 screens on desktop, tabs are keyboard operable, deep links open the right tab.

## 8. contact.html
Two columns: form card (name, email, topic select, message, honest "reply within X" only if the owner confirms a time) and a side card with the two emails, three phones (call/WhatsApp/Telegram buttons), city, working hours, booking link if provided. No fake map. Success state replaces the form with a mint alert.

## 9. blog.html and article pages
List: featured post large card, then 3-column grid with cover, category badge, title, date, read time. Category chips. Article: 720px reading column, 18px text, line-height 1.9, sticky table of contents on desktop, share row, related posts (3 cards). Code blocks with scroll, images with captions.

## 10. lab.html (tools)
Tool cards grid (icon chip, name, one line). Each tool opens in the same frame with a clean toolbar (white cards, no dark panels). Keep canvas areas on `--b-soft` background.

## 11. 404.html
Centre: `art-404.svg`, h1 "Page not found" (translated), one sentence, primary "Back to home", secondary "Browse courses". No search box needed.

## 12. admin.html (owner only)
Utility, not marketing. Left nav (Overview, Messages, Courses, Students, Certificates, Settings) collapsing to top tabs on mobile. Overview: stat cards + two small charts (hand-made SVG). Tables with sticky header, row hover, mobile as cards. Destructive buttons are rose-outlined and always ask for confirmation. Light and dark must both work.

## 13. Cross-page QA list
- No horizontal scroll at 320, 360, 390, 414, 768, 1024, 1280, 1920 (RTL and LTR).
- Contrast: body 4.5:1, large text 3:1, check badges and disabled states.
- Keyboard: skip link, visible focus, dropdowns and dialogs trap and return focus.
- Console clean. Supabase flows (login, enrol, exam, certificate) unchanged.
- Report honestly what was and was not tested.
