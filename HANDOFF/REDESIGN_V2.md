# CineCode Academy: Redesign V2 (analysis, plan, split between two Claudes)

Date: 2026-11-29. Written by the chat Claude that has the repo + a headless browser.
State of `main` right now: v196-v199 merged (light design system `assets/css/brand2.css`, indigo #2563EB, Vazirmatn, light footer, portfolio tabs, academy cards, indigo logo files). The earlier two commits by the other Claude to `brand2.css` were replaced by this version. **Everybody: pull main before touching anything.**

## 1. What the research says (sources at the end)
Course platforms (Domestika, MasterClass, Maven, Skillshare type sites):
- Header is small: logo, category menu, search, "all courses", login/register. 5-8 items. Categories are the main navigation, not the page list.
- Hero: one bold headline, one primary action, real visual proof (thumbnails, previews). Social proof near the top (ratings, testimonials, numbers that are true).
- Course cards: thumbnail, level, lessons count, instructor, one clear action. A "continue learning" dashboard with progress.
- Footer: 4-6 columns max, logo + 1-2 sentence tagline, quick links, categories, contact, newsletter OR one CTA, legal bar. Min 14px text, 44px tap targets, accordions on mobile, current year.
Filmmaker / video-editor portfolios (Format, Vimeo):
- The reel goes first, front and centre on the home page. Then 3 main project types, each as a playlist/collection.
- Each project page: one big video first, then role, collaborators, short brief/summary, how it met the brief, behind-the-scenes stills. Never assume the video explains itself.
- Start simple, curate only the strongest work, several clear contact calls to action, credentials/testimonials.
Awwwards-level craft (trends): one strong type system, big confident headings, generous space, a restrained palette with ONE or TWO accent colours used with purpose, subtle motion that explains hierarchy, real imagery (not stock icons everywhere).

## 2. Where our site is weak (honest audit)
1. **Looks single-colour.** Everything is blue on white. No second colour, no tinted sections, no depth. Fix: colour system with discipline accents (below).
2. **No film identity on the home page.** Hero says cinema, work grid shows only posters. No reel, no motion. Fix: reel section first (needs the owner's video).
3. **Two different headers and footers** (home vs inner pages). Fix: one shared shell.
4. **Header overload** (7 controls + burger). Fix: logo, 3 dropdown groups, search, language, one auth button; QR/theme go to drawer/footer.
5. **Mixed message:** "academy opens soon" vs "Start learning free". Needs one owner decision.
6. **Weak facts:** "44 certificates" is the owner's own certificates, but reads like academy certificates. Rename "My certificates".
7. **Contact data repeated 3+ times**, fake decorative map. Fix: one contact block + booking link + real response time.
8. **Inline SVG icons copied in every page** (home is 68 KB). Fix: one local SVG sprite.
9. **Old font preloads** (Farhang) still in pages; **24 CSS files** fighting with `!important`.
10. **Floating clutter:** announcement bar + sticky header + dock + chat + cookie box.

## 3. Design direction (what "world class and calm" means here)
- **Base (unchanged):** page #F8FAFC, cards #FFFFFF, headings #0F172A, body #475569, hairline #E2E8F0.
- **Brand:** indigo #2563EB (actions, links, focus).
- **Discipline accents (new, this is what ends the single-colour look):**
  - Film and cinema: warm amber/coral (#F59E0B on #FFFBEB, text #92400E).
  - Graphic design: violet (#7C3AED on #F5F3FF).
  - Programming: teal (#0D9488 on #F0FDFA).
  - Success/free/verified: emerald (#059669 on #ECFDF5).
  Use them ONLY on badges, icon chips, card top-bars, section eyebrow labels. Never for big backgrounds. Keep buttons indigo.
- **Section rhythm:** alternate white / #F8FAFC / very soft tinted band (#EFF6FF) so the page has depth. One dark "reel" band is allowed (cinema moment) with a video.
- **Type:** Vazirmatn for Persian, Inter for Latin, headings 800, body 400/500, 16-18px body, line-height 1.8, heading sizes with clamp().
- **Icons:** Lucide style, 2px stroke, 20px default, from ONE local sprite. Each discipline has its own icon in its accent chip.
- **Motion:** only reveal-on-scroll, hover lift, smooth tab change. Respect reduced motion.
- **Imagery:** only the owner's real work and photos. No stock hotlinks (CSP blocks them anyway).

## 4. Home page target order
1. Header (shared shell)  2. Hero (headline, 1 primary + 1 secondary action, real work collage)  3. REEL band (video, placeholder until the owner gives a link)  4. Three disciplines as 3 coloured cards (Film, Design, Code) linking to collections  5. Courses preview (cards, honest "opens soon / notify me" until decided)  6. Selected case studies (2-3 with role + result)  7. About + my certificates (renamed)  8. Testimonials/credentials (only if real)  9. One contact block + booking  10. Footer (4 columns + legal bar).

## 5. Split of work (no collisions: each file has ONE owner)
### Chat Claude (me) owns
- `assets/css/brand2.css` (tokens, accents, components), `assets/css/wow.css`, `assets/js/wow.js`.
- `index.html` (home redesign per section 4) and `assets/js/nh.js`.
- Shared shell: header + footer markup/JS and their CSS (home and inner pages), drawer, language/auth buttons.
- Portfolio: `portfolio.html`, `works.html`, `assets/js/portfolio.js`, case-study page layout.
- Logo/OG/favicon files, `sw.js` version bump on my releases.
### Claude Code (second Claude) owns
- FIRST, as one quick PR (so others can branch from it): remove old Farhang font preloads from all HTML; build `assets/img/icons.svg` (Lucide-style sprite, only icons used) plus a tiny script that lists which icons the repo uses.
- Inner pages content and their CSS: `academy.html`, `course.html` (learning view, progress bars, lesson list), `auth.html`, `account.html`, `resources.html` (library), `certificates.html`, `blog.html`, `services.html`, `lab.html`, `contact.html`, `admin.html`. New rules go in NEW files per page type (e.g. `assets/css/pg-academy.css`), linked after `brand2.css`. Do not edit `brand2.css`; ask me for a token instead.
- Replace inline SVG icons with the sprite on the pages it owns (after the sprite PR); I do the same for the home page and shell.
- QA at the end: screenshots at 320/390/768/1280, RTL+LTR, no horizontal scroll, axe serious/critical = 0, keyboard walk. Report honestly what was not tested.
### Rules for both
- Branch per task (`chat/...`, `code/...`), PR, short Persian summary for the owner, bump `sw.js` const V on release (I bump on mine; the other Claude tells me its number or uses +1 on the latest main).
- Never touch Supabase logic, routing, `_headers`. No CDN, no external fonts/images.
- Before any edit: `git pull origin main`. Never force-push.

## 6. Questions only the owner can answer
1. Is the academy open for enrolment now or "coming soon"? 2. A showreel video (YouTube ID or file) and a booking link? 3. The 44 certificates: show as "my certificates"? 4. Which domain is live (delicate-frost-e2d6.cinecode.workers.dev or another)? 5. Is Pashto really live? 6. Delete the old folder `site-v181 (1)` from the repo?

## 7. PROMPT to paste into the second Claude (Claude Code)
> You work on the repo `ansarulhaqmubarez/ansarulhaq-portfolio` (static HTML/CSS/JS, Cloudflare auto-deploys `main`, CSP forbids CDNs/external fonts/images). First run `git pull origin main` and read `HANDOFF/REDESIGN_V2.md` completely (sections 3, 5, 6). Another Claude (chat) owns brand2.css, index.html, nh.js, the shared header/footer and the portfolio pages. You own the pages and tasks listed under "Claude Code owns". Reply to the owner in short, simple Persian (he is not a developer), with numbered click-by-click steps when he must do something. Work in this order, one PR each: (1) remove Farhang preloads and build `assets/img/icons.svg`; (2) take baseline screenshots of your pages at 390/768/1280, report 10 lines of what is broken; (3) redesign academy + course learning view (clean grid, level badge in discipline colour, lessons count, instructor, progress bars, sticky lesson list) in a new `assets/css/pg-academy.css`; (4) auth + account dashboard; (5) library, certificates, blog, services, lab, contact, admin; (6) QA and a final honest report. Use only the tokens in brand2.css (`--b-*`); if you need a new token ask the owner to tell the chat Claude. Do not touch files owned by the chat Claude. After each PR give before/after screenshots and how to undo (Revert PR). Never invent facts about the owner; ask.

## Sources
- Format, filmmaker website strategies: https://format.com/magazine/filmmaker-website-strategies
- Vimeo, video editor portfolio: https://vimeo.com/blog/post/video-editor-portfolio
- Subframe, online course website examples: https://www.subframe.com/tips/online-course-website-design-examples
- UXPin, footer design best practices 2026: https://www.uxpin.com/studio/?p=36595

## UPDATE v201: FINAL brand palette (supersedes section 3 colours). Everyone must follow it.
Brand feeling: calm, pure, beautiful, loving. Signature "dawn" gradient: blue mist, lavender, rose.
- Primary "Serene Blue" #3E6BE8 (hover #3057CF). Based on the 2027 Colour of the Year Luminous Blue (WGSN/Coloro), softened.
- Ink #1E2A4A (headings), body #55617D, hairline #E6EAF5, page #F9FAFF, cards #FFFFFF.
- Love/beauty: rose #E8799F (soft #FFF0F5, text #B03A66). Design discipline.
- Film: apricot #F59E6B (soft #FFF3EB, text #A9501C). Code and success: mint #5CBF9A (soft #ECF9F3, text #1F7A5A).
- Pearl bands: #FAF5F7 to #F5F7FF. Never use pure black, never neon.
- Tokens live in `assets/css/brand2.css` (`--b-*`). Do not hardcode colours elsewhere.
