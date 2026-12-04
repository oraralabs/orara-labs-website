# Orara Labs website

Orara Labs is a health technology implementation consultancy and product studio. This repo is its public website.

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
- The USyd capstone finding must not be productised, packaged or presented as an Orara offering without clearance from Prof. Adam Dunn (and likely eHealth NSW). Describing the research question and method is fine; flag any change that goes further.
- No overstated credentials, invented case studies or borrowed logos.

## Git
- Never push to `main` directly. Work on a branch and open a PR.
- Do not change DNS or Cloudflare settings from this repo.
