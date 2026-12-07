# Orara Labs website

Orara Labs is the parent brand: a consultancy and studio working on information quality in high-stakes systems, starting with health. It incubates separate product companies. This repo is the parent's public website.

## Structure of the brand
- **Orara Labs (parent):** the point of view ("Fix the information before you fix the model."), the open method guide, and services offered directly (currently the Handover Audit).
- **Products:** separate companies, shown on `/work` as placeholders only. `[Product 1]` and `[Product 2]` stay as bracketed placeholders, "In development", until Amr supplies names and approves copy. Do not name the sector of Product 1, describe Product 2, or add screenshots, metrics, clients or team members.
- Single-founder voice: "I" or "Orara Labs". No "we" implying a team, no invented team members.
- Sections: Home, Work (products, services, research and writing), Method (`/method`), Handover Audit, Demo, About and contact.

## Design direction
- Editorial and type-led: warm paper, near-black ink, one vermilion accent. No dark gradient heroes, glows, centred three-card rows, pills or heavy rounding. No stock imagery.
- Type: Newsreader (display and long-form), Instrument Sans (UI), IBM Plex Mono (labels).
- Layout: a left label rail and a ruled, numbered section pattern (`.split`, `.section`, `.index` in `global.css`). Left-aligned, long measures.

## Stack
- Astro (static output), MDX content collections. Node 22+.
- `npm run dev` for local, `npm run build` outputs to `dist/`.
- Deployed as a Cloudflare Worker with static assets (`wrangler.jsonc`), built from `main` via Workers Builds. Build command `npm run build`, deploy command `npx wrangler deploy`.
- Design tokens live in `src/styles/tokens.css`. Use tokens, never hard-coded values in components.
- Work entries are MDX files in `src/content/work/` (schema in `src/content.config.ts`). Each gets a page at `/work/<file-name>`.
- `legacy/` is the archived 2025 portfolio. It is not built or deployed. Do not edit it except to remove problems.
- Backlog lives in GitHub issues on this repo.

## Writing rules (all public copy)
- Australian English (organisation, programme where appropriate, colour, centre).
- No em dashes in any public or client-facing copy. Use a full stop, comma or colon.
- Plain, confident voice. No filler, no hype.
- Contact address is hello@oraralabs.com only. Never publish a personal email address.
- Copy marked `TODO(Amr)` is placeholder. Do not replace it with invented claims.

## Hard rules
- Synthetic data only in demos, screenshots and examples. Never real patient, SDPR, ServiceNow or employer data.
- No client names, logos or case studies without written permission.
- No paid offers, pricing or "book a call to buy" on the site. Orara does not sell services publicly at this stage.
- [Product 2] is expected to relate to health ticket quality, which sits close to the capstone finding. The rule below applies to it fully: no description of it on the site until cleared.
- The USyd capstone finding must not be productised, packaged or presented as an Orara offering without clearance from Prof. Adam Dunn (and likely eHealth NSW). Describing the research question and method is fine; flag any change that goes further.
- No overstated credentials, invented case studies or borrowed logos.

## Git
- Never push to `main` directly. Work on a branch and open a PR.
- Do not change DNS or Cloudflare settings from this repo.
