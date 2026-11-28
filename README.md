# Memory Log

Memory sports practice logger for classical ten-discipline championships and Memory League. The MVP is bilingual (English/Japanese), supports light/dark themes, logs individual attempts, and visualizes personal bests and recent form.

## Run locally

```bash
npm install
npm run dev
```

The MVP works offline with browser storage. Supabase is optional; apply `supabase/schema.sql` before wiring authentication and cloud sync.

## Publish on GitHub Pages

1. Push the repository to a GitHub repository using the `main` branch.
2. In repository Settings → Pages, choose **GitHub Actions** as the source.
3. The included workflow tests, exports and deploys the app automatically.

For a local static build, run `npm run build`; the complete site is generated at `out/index.html`.

See [docs/specification.md](docs/specification.md), [docs/scoring-sources.md](docs/scoring-sources.md), and [docs/implementation-audit.md](docs/implementation-audit.md).
