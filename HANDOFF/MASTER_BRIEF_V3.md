# MASTER BRIEF V3 (authoritative, from the owner, 2026-11-29)

This file OVERRIDES `PAGES_SPEC.md` (sections 1 to 4: academy, course, auth, account) and any earlier assumption that the academy and student sign-in are live.
Everything else in `REDESIGN_V2.md` and `PAGES_SPEC.md` still applies (tokens, `.b-*` components, QA rules, art in `assets/img/art/`).
Reply to the owner in short, simple Persian. Never mark a feature done until it works and a test passed. Never invent data, logos, degrees, certificates, domains.

## 1. What the site is now
A professional **personal brand + portfolio + online resume** for Ansarulhaq Mubarez, with a real **admin CMS**. The academy stays in the structure but shows **"Coming soon"**. Student sign-in and sign-up are **disabled** (kept in code, hidden from public menus, easy to re-enable later).
Priority order of attention: Portfolio (centre of the site) > Home > About, Education, Experience, Certificates, Skills, Services > Admin CMS > Academy (coming soon).

## 2. Information architecture
Public pages: Home, About, Portfolio (+ one detail page per project), Education, Experience, Certificates (the owner's own), Skills and Services, Brands and Partners (section on home, own page only when real data exists), Achievements, Academy (Coming soon), Contact, Blog (keep if it exists).
Header: logo | Portfolio | About | Experience and Certificates (dropdown: Experience, Education, Certificates, Skills) | Services | Contact | language | theme toggle. No student login or register link. Academy appears as "Academy (soon)" in footer or a dropdown, not as a main CTA.
Footer: short bio, important links, social links, contact data, copyright. One shared header and footer on every page (the 12-page audit in `REDESIGN_V2.md` still counts).

## 3. Home page order (each section is a CMS block with order and visible switch)
1 Hero (title, role line, personal photo or brand art, 2 buttons: View portfolio, Contact) | 2 About short | 3 Skills (grouped) | 4 Services | 5 Featured portfolio | 6 Experience (short timeline) | 7 Education (short) | 8 Certificates (featured only) | 9 Courses and learning (Coming soon card) | 10 Achievements | 11 Brands and partners (hidden until real logos exist) | 12 Contact.
Each section: eyebrow, heading, 1-line lead, cards, "View all" link to its own page. Calm, spacious, not crowded. Light animations only.

## 4. Data model (inventory first: `HANDOFF/cms-*.sql` already contain part of this, reuse before creating)
Tables, all with `status` (draft/published), `sort_order`, `created_at`, bilingual fields (fa/en, ps later) stored as jsonb or `_fa/_en` columns, whichever the repo already uses:
`projects` (title, slug, category, summary, role, tools[], year, cover, links, featured), `project_media` (project_id, type image/video, url, caption, sort), `education`, `experience` (org, title, start, end, status, duties[], achievements[], logo), `certifications` (title, issuer, date, image, credential_id, verify_url, category, description), `skills` + `skill_categories`, `services`, `brands` (name, logo, url), `achievements`, `courses` (for the future academy), `home_sections` (key, order, visible, content), `nav_items`, `site_settings` (contact, social, seo, footer), `media` (library), `messages`.
RLS: public `select` only where `status='published'`; insert/update/delete only for staff (`is_staff()`). No service key in the browser. Student tables stay but are not exposed publicly.

## 5. Admin (separate from the public site and from the student area)
Own layout: sidebar, stat cards, grouped menus, tables, standard forms, light and dark, Persian UI, responsive.
Modules: Home sections (order, visibility, text), Pages and texts, Header/Footer/Menus, Portfolio and project media, Experience, Education, Certificates, Skills, Services, Brands, Courses (future), Media library, Messages, Settings (contact, social, SEO), Users and roles.
Every module needs real Create, Read, Update, Delete, Publish/Draft, validation, delete confirmation, success and error messages, and must change the public page. Test each: change a title in admin, reload the public page, see it.
Access: only role admin/super_admin, enforced by RLS in Supabase (the site is static, so "server side" = database policies). Admin login is separate from the student login. Protect admin routes, handle sessions and sign-out.

## 6. Academy and students (right now)
- Academy page: professional "Coming soon" layout (art, one sentence, notify-me field using the existing newsletter/lead backend, list of planned areas only if the owner confirms them). No fake courses, no prices, no enrol button.
- Student sign-up, sign-in and dashboard: hidden from public menus and not reachable from public CTAs. Keep files and tables. Add one switch in `site_settings` (`students_enabled=false`) so they can be turned on again later.
- Do not merge student area with admin.

## 7. Content rules (real data only)
- Education, work, certificates, brands: only what the owner supplies or confirms. Known facts from earlier chats (confirm before publishing): Kabul University (cinema), Salaam University, Islamic Azad University, University of the People; AlifBa Educational Center, Academy Baitul Hamd; about 44 personal certificates already listed on the site.
- No placeholder logos. Empty section = hidden section, not a fake one.
- "Sample" label for any demo content.

## 8. Design
One system: `brand2.css` tokens and `.b-*` components. Navy and soft blue with white and light grey, calm accent colours, Persian font = Vazirmatn (owner may supply another licensed Dari font later), English font = Inter, one icon set, standard buttons, cards, spacing, soft shadows, light and dark. No page may have its own colours or fonts. Avoid huge cards, crowded layouts, scattered pages and fake features.

## 9. Performance, SEO, accessibility
Clean shared components, optimised images (WebP/AVIF where possible, width/height, lazy), no heavy libraries, one CSS entry per page type, SEO meta and canonical (ask which domain is live), sitemap, a11y (labels, focus, contrast), mobile and desktop.

## 10. Files and backups
Before big changes tag or branch a backup. Do NOT delete `site-v181 (1)` until the owner confirms a backup. Do not delete any file before `grep` shows nothing links it.

## 11. Order of work
1 Audit all pages and fix structure and design (shared header/footer, tokens) | 2 Home redesign with the 12 sections | 3 Portfolio (list, filters, detail pages), then Education, Experience, Certificates, Skills, Services | 4 Admin CMS with real database connection | 5 Content modules, brands, header, footer, menus | 6 Auth separation (admin vs student, students disabled) | 7 Academy Coming soon + future-ready structure | 8 Speed, security, responsive, SEO | 9 Full real testing and fixes.

## 12. Who does what (unchanged split, see `REDESIGN_V2.md`)
Claude A (owns `index.html`, `brand2.css`, `wow.*`, portfolio pages): steps 1 to 3 on the home and portfolio side.
Claude B (owns the rest): steps 3 (other pages), 4 to 8 for admin, auth, academy, certificates, resources, services, contact, blog. Admin CMS (step 4 and 5) is the largest job: split it by module, one PR per module, each tested end to end.

## 13. Questions only the owner can answer
1 Send or confirm education and work entries (dates, titles, tasks). 2 Do real partner/brand logos exist? 3 Personal photo for the hero? 4 Languages to show now: fa, en, ps? 5 Which domain is live: `delicate-frost-e2d6.cinecode.workers.dev` or `mubarez.amobariz383.workers.dev`? 6 Planned academy topics to show on the Coming-soon page, if any.
