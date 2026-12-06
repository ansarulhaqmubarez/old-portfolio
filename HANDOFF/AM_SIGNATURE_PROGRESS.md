# AM SIGNATURE — execution handoff

Updated: 2026-12-06

## Source audit
- Existing source repository: ansarulhaqmubarez/old-portfolio (public, default branch main).
- Existing project is a static HTML/CSS/JavaScript site deployed for Cloudflare Pages; it has no build step.
- Repository tree contains 509 entries, including public pages, shared scripts/styles, data files, 84 graphic-design works, 44 certificate image assets, and a resource archive.
- Existing platform includes portfolio, academy/course pages, certificate verification, authentication UI, admin/student areas, contact/feedback, resources, social links and bilingual Persian/English UI.
- The prior QA handoff records real Supabase auth and live message delivery as not fully verified. Course registration has a known unresolved owner-reported error. Do not claim those are production-tested.
- Existing certificate and portfolio data have sample/verification flags. Keep those distinctions; never convert sample records into real claims.

## Changes in this branch
- Created isolated branch: am-signature-luxury (main remains untouched).
- Rebranded homepage metadata and structured data to AM SIGNATURE / Ansarulhaq Mubarez.
- Replaced the homepage's legacy header/footer logo image with a typographic AM SIGNATURE wordmark. No replacement logo artwork was fabricated; no verified AM logo asset was found in the source tree.
- Added a graphite/obsidian/platinum homepage design layer with responsive typography, refined surfaces, contrast and reduced-motion handling.
- Updated homepage bilingual document titles.
- Updated shared inner-page navigation and footer branding to the AM SIGNATURE typographic wordmark.
- Preserved the existing portfolio, academy, certificates, Supabase integration and original media assets.

## Not yet complete / must be verified
- This is the first rebrand implementation pass, not a completed 100% platform rebuild.
- No browser/device run or production deployment has been performed in this environment.
- No verified official AM logo file was present; owner must supply it if a graphical logo is required.
- Existing pages still need a full design pass so their visual system consistently matches the new brand.
- Need review all page metadata, Open Graph images, canonical domain, favicon/manifest and social previews after the owner confirms the production domain.
- Real Supabase sign-up/login, email delivery, RLS, student/admin permissions, course enrollment, contact delivery, file uploads and analytics need live integration tests.
- Existing domain is a CineCode workers.dev address; do not silently replace it with an invented domain.
- Owner-supplied CV, project case-study details, verified certificates, and original film/photo media remain required where not already present.

## Next execution order
1. Complete brand system across all public pages and dashboards without deleting existing functionality.
2. Review and refine homepage composition and all responsive breakpoints.
3. Inspect current Supabase schema/migrations and reconcile all SQL handoff files before changing backend behavior.
4. Run real authentication, enrollment, contact, admin/student authorization and certificate verification tests after credentials/owner test accounts are available.
5. Run accessibility, performance, link, asset and responsive regression checks.
6. Confirm production domain and deploy only after tests and owner approval.
