# Personal Brand Website Redesign Implementation Plan

> For agentic workers: REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Create a calm, modern, consistent bilingual portfolio experience with a stable shared public shell and distinct admin/student surfaces.

**Architecture:** Keep the existing static HTML/CSS/JavaScript architecture. Introduce a focused design-token and component layer, then incrementally repair the shared public shell and page families without replacing the current CMS or changing the deployment domain.

**Tech Stack:** HTML, CSS, vanilla JavaScript, existing local fonts/assets, Playwright browser tests.

**Spec:** docs/superpowers/specs/2026-11-30-brand-experience-design.md

## Global Constraints
- Do not change the live domain, canonical domain, sitemap origin or deployment settings.
- Do not delete parked content; keep all unverified records out of public view.
- Student registration, login and dashboard remain disabled.
- Do not invent certificate dates, credential links, degree details, experience, customer logos, portraits, reviews or client results.
- Do not add heavy UI frameworks or remote font/icon dependencies.
- Preserve the existing static-site architecture and CSP constraints.
- Keep admin visually and structurally separate from the public shell.

## Review Focus
- Persian RTL at narrow widths: navigation, icon placement, form alignment and horizontal scrolling.
- English LTR at narrow widths: navigation ordering and text truncation.
- Empty search/certificate/portfolio results: no broken counters, empty headings or console errors.
- Admin page: public shell styles must not leak into admin controls or data tables.
- Reduced-motion and keyboard-only navigation: all interactive elements remain operable.

---

### Task 1: Baseline inventory and regression harness

**Files:**
- Create: tests/browser/public-shell.spec.js
- Create: playwright.config.js
- Modify: package.json only if a project test manifest already exists and is suitable; otherwise create a minimal dev-only Playwright Test manifest.
- Inspect: all root HTML files and shared shell scripts.

**Interfaces:**
- Produces baseline checks for shared shell, RTL/LTR, responsive overflow and browser console errors.
- Consumes the existing static site served from repository root.

- [ ] Inventory every root HTML page and classify as public, admin, student, kiosk or utility.
- [ ] Add Playwright tests for homepage load, shared header/footer presence, viewport overflow and console/page errors.
- [ ] Run baseline tests against the current implementation and record existing failures without masking them.
- [ ] Commit the baseline harness.

### Task 2: Unified brand tokens and public shell

**Files:**
- Create: assets/css/brand3.css
- Modify: public HTML page templates to load the new stylesheet after legacy styles.
- Modify: assets/js/nav2.js, assets/js/shell2.js, assets/js/foot2.js only where the shell requires behavior fixes.
- Test: tests/browser/public-shell.spec.js

**Interfaces:**
- CSS tokens use --brand-* names and are the only source for new public shell colors, spacing, radii and shadows.
- Existing shell mounts continue to populate #site-header and #site-footer.

- [ ] Add failing assertions for header collision, footer overflow, visible focus and 44px target sizing.
- [ ] Run tests and confirm they expose the current defects.
- [ ] Implement restrained warm-light and low-glare dark tokens with existing fonts.
- [ ] Normalize public header layout, dropdowns, language/theme controls and mobile drawer.
- [ ] Normalize footer columns, contact/social rows and mobile collapse behavior.
- [ ] Run browser checks at 320, 390, 768, 1024 and 1440 widths in RTL/LTR and light/dark.
- [ ] Commit the shared shell.

### Task 3: Homepage redesign

**Files:**
- Modify: index.html
- Modify: homepage-specific renderer(s) discovered during inventory (expected assets/js/nh.js or assets/js/app.js).
- Modify: assets/css/brand3.css
- Test: tests/browser/homepage.spec.js

**Interfaces:**
- Homepage continues to read verified public data from window.SITE.
- Section order follows HANDOFF/MASTER_BRIEF_V3.md.

- [ ] Add tests for hero CTAs, section order, hidden unverified sections and no horizontal overflow.
- [ ] Rebuild the hero and section rhythm around identity, portfolio and contact.
- [ ] Add restrained icon-led service/skill groups and featured portfolio presentation.
- [ ] Correct homepage title/description/OG text to personal portfolio wording without changing canonical host.
- [ ] Verify desktop/mobile, RTL/LTR and both themes; commit.

### Task 4: Certificates and portfolio presentation

**Files:**
- Modify: certificates.html, works.html, project.html
- Modify: assets/js/showpages.js, portfolio renderers as required.
- Modify: assets/css/brand3.css
- Test: tests/browser/content-pages.spec.js

**Interfaces:**
- Certificates use the four confirmed titles in HANDOFF/OWNER_DATA.md only.
- No dates, verify URLs, images or credential IDs are rendered unless supplied later.

- [ ] Add tests for four certificate cards and absence of fabricated metadata.
- [ ] Implement readable document cards and a manually controlled RTL horizontal rail with keyboard support.
- [ ] Improve project cards, category filters and case-study hierarchy without publishing sample projects.
- [ ] Verify empty states and no broken image requests; commit.

### Task 5: Search, contact and auth experience

**Files:**
- Modify: search page/component files identified during inventory.
- Modify: contact.html, auth.html and related renderers/styles.
- Modify: assets/css/brand3.css
- Test: tests/browser/interaction-pages.spec.js

**Interfaces:**
- Search indexes only currently public/visible content.
- Auth remains unavailable to students while admin authentication stays separate.

- [ ] Test search query, no-result, keyboard and clear behavior.
- [ ] Improve contact form labels, validation, success/error feedback and contact-card hierarchy.
- [ ] Give disabled student auth a clear, non-confusing state; do not create a false login flow.
- [ ] Verify keyboard and mobile behavior; commit.

### Task 6: Independent admin and student surfaces

**Files:**
- Modify: admin.html, assets/css/adshell.css, admin page scripts only where required.
- Inspect: student pages and students_enabled=false behavior.
- Test: tests/browser/admin-shell.spec.js

**Interfaces:**
- Admin retains its own sidebar/topbar and role-protected functionality.
- Student files/tables remain present but inaccessible while disabled.

- [ ] Add tests proving public header/footer CSS does not alter admin shell geometry.
- [ ] Refine admin navigation, cards, tables, forms and responsive sidebar using a distinct neutral admin palette.
- [ ] Confirm student routes and CTAs remain disabled; commit.

### Task 7: Full browser QA and handoff

**Files:**
- Modify: tests and design notes only as required.
- Create: HANDOFF/REDESIGN_QA_2026-11.md

- [ ] Run the full Playwright suite.
- [ ] Check representative public pages at 320, 390, 768, 1024 and 1440 widths, RTL/LTR, light/dark.
- [ ] Check keyboard navigation, reduced motion, contrast and touch target sizes.
- [ ] Record every untested route and any remaining issue; do not claim untested pages are complete.
- [ ] Commit final QA report.
