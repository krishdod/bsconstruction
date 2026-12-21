# Contributing

The maintained application lives in `bhagwandas-site/`. The root static prototype is historical.

## Development

Use Node.js 22 and npm:

```bash
cd bhagwandas-site
npm ci
npm run dev
```

Before opening a pull request, run:

```bash
npm run lint
npm test
npm run optimize-images -- --check
npm run build:cloudflare
npm run build
```

- Keep changes focused and explain the problem, approach and verification.
- For UI changes, include desktop and mobile screenshots and check keyboard navigation, reduced motion, light/dark appearance and English/Hindi.
- Add tests for changed validation, content mapping or inquiry behavior.
- Use bundled content or mocks; do not send real enquiries in tests or commit credentials.
- Use approved images and accurate project information. Preserve image attribution and sample labels.

For architecture and deployment, see the [README](README.md), [handover guide](bhagwandas-site/docs/HANDOVER.md) and [integration guide](bhagwandas-site/docs/INTEGRATIONS.md).
