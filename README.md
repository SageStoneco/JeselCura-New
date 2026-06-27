# Jesel Cura Portfolio

A polished React/Vite portfolio for Jesel Cura, focused on operations, customer success, scalable systems, and virtual assistant support.

## Local development

```bash
pnpm install
pnpm dev
```

## Production build

```bash
pnpm build
pnpm preview
```

## GitHub Pages deployment

This repository is deploy-ready for GitHub Pages via `.github/workflows/deploy.yml`.

1. Push the `main` branch to GitHub.
2. In repository settings, set **Pages → Source** to **GitHub Actions**.
3. The workflow installs dependencies with pnpm using `--no-frozen-lockfile`, builds the Vite app, and publishes `dist`.
4. `public/CNAME` configures the custom domain `www.jeselcura.me`.
5. `public/404.html` and the redirect snippet in `index.html` preserve client-side routes when visitors load deep links directly.

For a project page instead of a custom/root domain, set `VITE_BASE_PATH=/repository-name/` in the Pages workflow build step.
