# Technical Plan: Samuli UIAMG MVP on Vercel

## Summary
- Build a **static-first Next.js + Tailwind** site for MVP launch on Vercel.
- Implement 4 routes: `Home`, `Services`, `Expertise`, `Inquiry`.
- Keep the existing Alpine Minimalist design system/tokens unchanged.
- Exclude expeditions and backend inquiry handling from v1; inquiry is direct-contact only.

## Implementation Changes
- Create a Next.js App Router project (TypeScript) with Tailwind and global design tokens mapped in `tailwind.config.ts`.
- Build shared layout primitives: fixed header/nav, section wrappers, CTA button styles, and responsive grid utilities.
- Implement page modules:
  - Home: authority hero, trust strip, CTAs to Services and Inquiry.
  - Services: scannable card grid with category filter (`All`, `Guiding`, `Courses`) and card CTA to Inquiry.
  - Expertise: UIAMG credentials, bio, safety/quality positioning, experience highlights.
  - Inquiry: static contact cards (`mailto:`, `tel:`, optional `wa.me`) and response-time expectation text.
- Store all content in repo-managed typed data (no CMS) and render pages from that content layer.
- Keep MVP interaction scope limited to navigation, card filtering, and external contact link actions.

## Public Interfaces / Types
- Add typed content contracts (e.g. in `src/content`):
  - `ServiceCategory = "guiding" | "courses"`
  - `ServiceCard { slug, title, category, duration, level, location, season, outcome, badges[] }`
  - `CredentialItem { label, value }`
  - `ContactMethod { type, label, href, availabilityNote? }`
- Export one `siteContent` object used by all routes so copy/data can be updated without touching UI components.
- No external API endpoints in MVP; no form-submit contract.

## Test Plan
- Quality gates on every PR: `lint`, `typecheck`, `build`.
- Add smoke E2E checks for core flow:
  1. User can go from Home -> Services -> Inquiry in <= 2 clicks.
  2. Service filtering shows correct cards for Guiding/Courses and handles empty state text.
  3. Every `Book / Ask Availability` CTA routes to Inquiry.
  4. Contact actions render valid `mailto:` and `tel:` links (and `wa.me` when configured).
  5. No expedition labels/routes/sections appear in nav, content, or metadata.
- Run responsive QA at desktop/tablet/mobile breakpoints for card readability and CTA visibility.

## Vercel Release Plan
- Connect Git repository to Vercel using the Next.js preset.
- Deployment model:
  1. Preview deployment for every PR.
  2. Production deployment from `main`.
  3. Launch first release on `*.vercel.app` domain.
- Build/runtime settings:
  - Framework: Next.js (auto-detected)
  - Build command: default Next.js build
  - Env vars: none required for MVP unless analytics is added
- Release checklist for v1:
  1. Metadata/title/description and OG image set.
  2. Contact details verified (email/phone/WhatsApp).
  3. Lighthouse/performance sanity check on key pages.
  4. Production deploy from tagged `v1.0.0`.

## Assumptions and Defaults
- Content language is single-language (English) for MVP.
- All service/credential/contact content is maintained in-repo, not in CMS.
- Inquiry remains manual direct contact; no backend form processing in v1.
- Custom domain setup is deferred to post-MVP.
