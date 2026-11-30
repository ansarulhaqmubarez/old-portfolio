# DESIGN CRAFT RULES (distilled from three public design skills, adapted to this site)

Sources read on 2026-11-30 (public GitHub repos): `Leonxlnx/taste-skill` (taste-skill 2.5), `pbakaus/impeccable`, `emilkowalski/skill` (emil-design-eng). Their scripts need Node, Chrome and stock photos, so they cannot run as-is on this static, CSP-locked site. What is useful is the judgement. These rules apply to both Claudes and sit **below** `MASTER_BRIEF_V3.md`, `OWNER_DATA.md` and `OWNER_DECISIONS_2026-11-30.md` (those always win).

## 1. Pick the mode of each surface first (Impeccable)
- **Home, Academy (coming soon), Services:** Persuade. One promise, one main action, proof that is real.
- **Portfolio, project pages, gallery, reels:** Experience. The work leads from the first screen; the interface steps back (small chrome, big images, no decoration that competes).
- **Library, blog, articles, CV text:** Read. Structure for comprehension, comfortable measure (about 65 characters), generous line height.
- **Admin, dashboards, forms:** Operate. Scannable, consistent, familiar patterns; expression only in precise details.
Brief wins: keep what the owner pinned (brand palette, fonts, Persian-first). Refinement keeps identity and copy; a redesign replaces the look but keeps facts.

## 2. Layout and taste (taste-skill, adapted)
- One system: one button pair (filled + outline), one card style, one radius scale, one link look, one heading scale.
- Equal content edges: everything sits on the container lines. No block pushed to one side, no sideways scroll at 320 to 1920 px.
- Every section is at most two screens tall at 1440x900, its heading first, nothing half empty, no neighbour's heading peeking in.
- Every visual must render at 1440, 1024, 768 and 390 (no empty grounds). Photos and screenshots are the owner's own work. No stock people as "the owner", no fake logos, no invented reviews, figures or customers.
- No caption under a picture that explains the picture; credits in one footer line.
- Real icons from the one local icon set, same size and stroke. Never a hand-drawn imitation of a real brand logo.
- Copy: headings name a thing, buttons are verb + object, at most two actions in the hero, one fact has one wording everywhere. Read the copy aloud in Persian and English.
- Tap targets 44px, visible focus ring, labels you can see, text contrast 4.5:1 (3:1 large).
- Contacts only as the owner chose to publish them (two emails, three phones).

## 3. Motion (Emil Kowalski's rules)
- Ask first: should it animate at all? Keyboard-driven and constantly repeated actions: no animation. Purpose must be feedback, state, spatial continuity or explanation, not "it looks cool".
- Easing: entering or leaving = ease-out. Use strong curves: `--ease-out: cubic-bezier(.23,1,.32,1)`, `--ease-in-out: cubic-bezier(.77,0,.175,1)`. Never ease-in for UI.
- Duration: press 100 to 160 ms, tooltips 125 to 200, dropdowns 150 to 250, modals and drawers 200 to 500. Everything else under 300 ms. Exit faster than enter.
- Press feedback: `:active { transform: scale(.97) }` on buttons and pressable cards.
- Never animate from `scale(0)`; start at `scale(.95)` with opacity 0. Popovers grow from their trigger; modals from centre.
- Animate only `transform` and `opacity`. Never `transition: all` (name the properties). No animating width/height/margin/padding.
- Prefer CSS transitions over keyframes for UI that can be toggled quickly (they retarget, keyframes restart).
- Hover effects only under `@media (hover:hover) and (pointer:fine)`.
- Stagger groups 30 to 80 ms between items, short, never blocking interaction.
- `prefers-reduced-motion`: remove movement, keep gentle opacity/colour changes.
- Nothing scroll-linked except one or two deliberate moments; no parallax on text; no fade-in on every section; no scroll-jacking.
- Review animations the next day and in slow motion (2 to 5x) in a real browser.

## 4. Verify by looking (all three agree)
A change is not done until it was **seen in a real browser** at 390, 768, 1280 (light and dark, RTL and LTR) and the console is clean. Screenshot before and after. Say what was not tested.

## 5. Audit of the current CSS against these rules (found by search, not yet fixed)
- `assets/css/brand2.css`: two `transition:all` (portfolio filter tabs: `.pf-tabs button,.tabs button,[role=tab]` with `.15s`, and `.pf .wkf figcaption` with `.3s`). Replace with the exact properties (`background-color, color, border-color` and `opacity, transform`) and an ease-out curve.
- Still to check in a browser-capable session: ease-in or `ease` curves on hover states, `scale(0)` entries in `wow.css/wow.js`, hover rules without the `(hover:hover)` gate, animated width/height, keyframes on togglable UI, missing `:active` press state on `.b-btn`.

## 6. Installing the skills for real (honest note)
A chat Claude cannot permanently "install" a skill into itself. They are folders of instructions plus scripts. To use them:
- **Claude Code session:** let it read each repo's README and install as the README says (it needs Node and a browser, which it has). Then ask it to run the skill's check on one page and show screenshots.
- **claude.ai:** Settings, Capabilities (Skills), upload the skill folder as a zip, if the owner wants them there.
- **Playwright:** already used for screenshot tests in the chat's sandbox for the earlier zips; the Claude Code session needs it on the cloned repo to take the required screenshots.
