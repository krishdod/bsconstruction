# Bhagwandas & Sons — application

The Next.js application for the construction website. See the [main project README](../README.md) for the demo, features, Lighthouse reports and hosting instructions.

```sh
npm ci
npm run dev
npm run lint
npm run test
npm run build:cloudflare
npm run preview:static
```

Optional provider variables are documented in [.env.example](.env.example). [Contact integration](docs/INTEGRATIONS.md) uses a Cloudflare Pages Function, and [Sanity content](cms/sanity/README.md) is fetched at build time with bundled fallbacks. Never commit actual secrets.

Normal Next.js hosting remains available through `npm run build` and `npm start`.
