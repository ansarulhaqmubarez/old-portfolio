# Brand Experience Redesign — Design

Date: 2026-11-30
Repository: ansarulhaqmubarez/ansarulhaq-portfolio
Base: main at c2b7fce126337508462339dbd023484e072a3ce5
Branch: redesign/brand-experience-2026-11

## Intent
Turn the existing bilingual personal portfolio into a calm, polished, modern and trustworthy personal-brand experience. Visitors should understand who the owner is, what work he does, how to view verified work and how to contact him without visual clutter or confusing navigation.

The owner explicitly delegated visual decisions, including palette, layout and interaction details. Preserve the existing brand mark and real owner-provided material; improve the visual system rather than inventing credentials, client logos, testimonials, photographs or project facts.

## Goals
- A consistent public-site header, navigation, search entry point and footer across every public page.
- A clear home page that prioritizes the portfolio and verified professional identity.
- Certificates displayed as elegant document-style cards using only the four owner-confirmed titles; dates, credential links and scans remain absent until supplied.
- Clear search and filtering with helpful empty states.
- Separate visual shells for public pages, admin CMS and future student area; admin remains operationally distinct.
- Consistent iconography, typography, spacing, focus states, responsive behavior and light/dark themes.
- Persian/Dari RTL and English LTR both work without overflow or overlap.
- Subtle, purposeful motion with reduced-motion support.
- Keep existing content and systems unless there is a clear verified reason to change; hide unverified content per owner decisions.

## Proposed visual direction (assistant design decision)
- Editorial, human, calm, premium personal-brand look.
- Light theme: warm ivory/off-white canvas, deep ink/navy typography, restrained deep-blue/teal primary accent, soft sage and muted amber as small supporting accents.
- Dark theme: deep blue-charcoal surfaces with warm, low-glare text and the same restrained accents.
- Avoid neon gradients, excessive glassmorphism, over-rounded cards, decorative noise and crowded dashboards.
- Use the existing licensed local fonts and existing icon assets/set; do not add external font/CDN dependencies.
- Use a disciplined 8px spacing rhythm, readable line lengths, clear heading hierarchy and 44px minimum touch targets.
- Public header is compact and consistent; admin uses a separate sidebar/topbar shell; student pages stay disabled and separate.

## Current-state findings
- The repository is a static bilingual site with no build step, and most public pages mount a shared header/footer through existing JavaScript.
- The current brand2.css applies a broad light palette and global selectors; some page-specific overrides conflict with it.
- shell2.js, nav2.js, foot2.js, app.js and data/content.js participate in rendering the shared shell and content.
- index.html metadata still describes CineCode Academy as the main product, contradicting the authoritative master brief.
- certificates.html has mismatched Open Graph title/URL metadata and its current public rendering shows zero certificates in the supplied screenshot.
- The admin page already has its own shell CSS and should not be forced into the public navigation layout.

## Constraints and non-goals
- HANDOFF/MASTER_BRIEF_V3.md, HANDOFF/OWNER_DATA.md, and HANDOFF/OWNER_DECISIONS_2026-11-30.md remain authoritative.
- Do not change the live domain, canonical domain, sitemap origin or deployment settings.
- Do not delete parked content; keep all unverified records out of public view.
- Student registration, login and dashboard remain disabled.
- Do not invent certificate dates, credential links, degree details, experience, customer logos, portraits, reviews or client results.
- Do not add heavy UI frameworks or remote font/icon dependencies.
- Preserve the existing static-site architecture and CSP constraints.

## Approaches considered
1. Patch individual pages: quick but preserves inconsistent shells and repeated defects. Rejected.
2. Replace the whole application/framework: high risk, unnecessary migration and likely to break existing static/CMS behavior. Rejected.
3. Incrementally unify the design system and shared public shell, then redesign page groups while keeping admin/student shells separate: recommended and selected by the owner's full delegation. It offers consistency without replacing the architecture.

## Delivery sequence
1. Audit all HTML page templates and shell mounting; establish baseline screenshots and automated checks.
2. Build one shared public design token layer and fix header, navigation, search entry point and footer.
3. Rebuild the homepage hierarchy and responsive composition.
4. Repair certificates and portfolio presentation using verified content only.
5. Improve inner pages, contact, search, auth states and empty states.
6. Refine the admin shell independently; keep student area disabled.
7. Run responsive, RTL/LTR, theme, accessibility and browser regression checks; document anything not verified.

## Acceptance criteria
- No header/footer collisions, clipped navigation, horizontal overflow or broken shared shell at 320, 390, 768, 1024 and 1440 CSS pixels.
- Shared public header and footer are consistent across all public pages.
- Search controls are labeled, keyboard operable and return sensible empty/no-result states.
- Home page clearly presents identity, portfolio, services/skills and contact in a calm visual hierarchy.
- Four confirmed certificates appear as text-only document cards until source files and credential details are supplied.
- Admin shell remains distinct and usable; student access remains disabled.
- Light/dark themes, Persian RTL and English LTR are checked.
- No console errors or failed local asset requests on tested pages.
- Existing content, contact data and canonical domain are not silently altered.
