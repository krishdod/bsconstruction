# Quality review — 23 October 2026

Targeted UI/UX, interaction and contact-flow checks of the existing construction design.

## Changes

- Delayed mobile blueprint layers hold their first animation frame instead of flashing in their finished positions before animating.
- Browser Back/Forward closes the command palette, releases the page scroll lock and lets section navigation restore focus.
- Direct concept-story pages no longer wait for the homepage-only intro before handling skip links.
- Material explanations remain 13px on phones instead of shrinking to 11px.
- A delayed successful enquiry response clears only an unchanged submitted draft. Newer edits remain available.
- Missing provider acknowledgements and connection failures use an unconfirmed-delivery message. A retry of the same payload keeps its idempotency reference. English and Hindi retry notices avoid claiming that an earlier attempt definitely failed.

## Validation

- ESLint and all 31 tests pass, including draft preservation, uncertain delivery and same-reference retries.
- Both `npm run build:cloudflare` and `npm run build` pass with Next.js 16.4.3.
- The [fresh Lighthouse accessibility audit](performance/skill-review-accessibility.json) scores 100 on the production static homepage with dialogs closed. This is an automated check, not a complete accessibility certification or a new performance measurement.
- Chromium viewport checks cover small phones, tablet breakpoints, landscape and desktop; English/Hindi, navigation alignment, story text reflow, keyboard skip links, palette history navigation and scroll unlocking are checked separately. Physical iOS/Android testing remains outstanding.
- No real enquiries were sent. Resend credentials and a verified sender are still intentionally unset; provider cases use mocks.

## Dependency audit

The build flagged Next.js 16.4.0. Next.js and its matching ESLint configuration were patched to 16.4.3 after checking the official advisories for [image optimization](https://github.com/advisories/GHSA-2464-fhr4-w9xw), [Server Actions](https://github.com/advisories/GHSA-p3m5-59mp-jv5r) and [cache functions](https://github.com/advisories/GHSA-673q-mjm6-r5xr). This does not assert that the static Cloudflare deployment exposed those server-specific paths.

`npm audit --omit=dev` reports **zero production dependency vulnerabilities** on this date. The full audit still reports six development dependency advisories: `@humanfs/node`, `brace-expansion`, `flatted`, `js-yaml`, `minimatch` and `picomatch` (one moderate, five high). Compatible update attempts, including a lockfile-only preview, were blocked by npm's `EALLOWREMOTE` policy while resolving the existing optional `@tailwindcss/oxide-wasm32-wasi` tarball. No package security policy was relaxed. These development dependency updates remain outstanding.
