# FicusSoft Interactive Website

Complete source for the FicusSoft product-engineering website.

## Requirements

- Node.js 22.13 or newer
- npm

## Run locally

```bash
npm ci
npm run dev
```

Open the local URL printed in the terminal, normally `http://localhost:3000`.

## Production build

```bash
npm run build
npm run start
```

## Main files

- `app/PremiumExperience.tsx` — content, sections, and interactive behavior
- `app/globals.css` — complete responsive visual system
- `app/layout.tsx` — metadata and favicon configuration
- `app/page.tsx` — server page entry point
- `public/favicon.png` — FicusSoft browser icon
- `.openai/hosting.json` — existing Sites project connection

## Updating content

Most homepage content is stored in arrays near the top of `app/PremiumExperience.tsx`, including services, client names, case studies, industries, technologies, articles, and testimonial placeholders.

Replace all text marked as illustrative, placeholder, or approval-required before using it as a final public company claim.

## Quality checks

```bash
npm run check
```

## Runtime and launch review

The production build targets Cloudflare Workers. `npm start` serves the built
Worker locally with Wrangler; it requires `npm run build` first. A plain Node
server cannot execute the Worker bundle. Deployment must use a compatible
Cloudflare Workers environment and the generated `dist/server/wrangler.json`.

Before public launch, replace or approve the placeholder quotes, illustrative
case studies, sector and technology lists, client permissions, and numerical
claims. Confirm the production domain in `app/layout.tsx`. Contact actions open
the visitor's email client; this repository has no form-delivery backend.

The UI supports keyboard-operated tabs, a skip link, visible focus indicators,
and reduced motion. Run `npm run check` and smoke-test `/`, `/privacy`, an unknown
route, security headers, and static assets against the built Worker before release.

## Review validation (November 2, 2026)

Lint, TypeScript, and the production build passed after the application fixes.
The build reports upstream vinext/RSC sourcemap and chunking warnings.
The corrected start command reaches Wrangler's local ready state. HTTP route
smoke tests could not connect from the review environment (EACCES/ETIMEDOUT),
so browser behavior and deployed response headers still need release validation.
