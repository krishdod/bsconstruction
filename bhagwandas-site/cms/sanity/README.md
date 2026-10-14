# Optional Sanity content

The site works without a CMS. `src/lib/fallbackContent.ts` supplies its construction studies and three process stages. Nothing here creates or connects an account automatically.

1. Create a free Sanity project with a **public** `production` dataset and create a Studio using the [official Studio setup guide](https://www.sanity.io/docs/studio/installation).
2. Copy `schemaTypes.ts` into that Studio, and pass its exported `schemaTypes` array to the Studio configuration's `schema.types`.
3. Create and **publish** 1–6 Construction study documents and exactly three Process stage documents. Give each an order, image and alt text, and fill each main text field. Image position and project specifications are optional. Process stages need 1–3 focus items. Preview/draft documents are not fetched.
4. Set `SANITY_PROJECT_ID` and `SANITY_DATASET=production` in Cloudflare Pages build variables. Rebuild the site.
5. Optionally connect a Sanity publish webhook to a Cloudflare Pages deploy hook. Keep the deploy-hook URL private.

The adapter uses the [published Query API](https://www.sanity.io/docs/http-reference/query) during the Next.js build. Updates become visible after a new deployment. It does not query Sanity on each visit, needs no browser token, and intentionally does not support private datasets or drafts. The whole bundled collection is retained if the published collection is incomplete, invalid or unreachable.

Accepted limits: titles and labels 80 characters, descriptions 300, alt text 240, focus items 80. Images must be uploaded into this project's dataset. Image position is two percentages from 0 to 100, such as `50% 48%`.

Each Construction study optionally accepts a `spec` object with `location`, `scope`, `scale` and `status`, each up to 100 characters on a single line. Unknown fields can stay empty. `isConcept` defaults to true, including for existing documents without that field. Keep it enabled for illustrative imagery. Disable it only after the business verifies the project information and has permission to publish the photos. Do not present stock photos as completed company work.

The bundled studies include generic scopes, an explicit `Illustrative study` status and sample locations and scales labelled `(Sample)`. Replace those examples with verified details before publishing actual projects. The parser accepts older published documents without metadata; missing fields are omitted from their cards. Oversized or malformed metadata retains the whole bundled collection rather than publishing partial content.

Business identity and contact information stay in [`src/config/site.config.ts`](../../src/config/site.config.ts), rather than in this optional CMS. Set verified phone, WhatsApp number, address, map link, hours and registration there when handing over a client site. The company profile URL and whether it is a sample are controlled there too. This CMS does not configure email delivery or replace Resend / Cloudflare secrets.
