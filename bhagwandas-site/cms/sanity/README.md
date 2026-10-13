# Optional Sanity content

The site works without a CMS. `src/lib/fallbackContent.ts` supplies its construction studies and three process stages. Nothing here creates or connects an account automatically.

1. Create a free Sanity project with a **public** `production` dataset and create a Studio using the [official Studio setup guide](https://www.sanity.io/docs/studio/installation).
2. Copy `schemaTypes.ts` into that Studio, and pass its exported `schemaTypes` array to the Studio configuration's `schema.types`.
3. Create and **publish** 1–6 Construction study documents and exactly three Process stage documents. Give each an order, image and alt text, and fill every text field except optional image position. Process stages need 1–3 focus items. Preview/draft documents are not fetched.
4. Set `SANITY_PROJECT_ID` and `SANITY_DATASET=production` in Cloudflare Pages build variables. Rebuild the site.
5. Optionally connect a Sanity publish webhook to a Cloudflare Pages deploy hook. Keep the deploy-hook URL private.

The adapter uses the [published Query API](https://www.sanity.io/docs/http-reference/query) during the Next.js build. Updates become visible after a new deployment. It does not query Sanity on each visit, needs no browser token, and intentionally does not support private datasets or drafts. The whole bundled collection is retained if the published collection is incomplete, invalid or unreachable.

Accepted limits: titles and labels 80 characters, descriptions 300, alt text 240, focus items 80. Images must be uploaded into this project's dataset. Construction studies are illustrative; use actual project claims only when you have accurate business information and permission to publish the photos.
