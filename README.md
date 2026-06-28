# Jesel Cura Portfolio

A polished React/Vite portfolio for Jesel Cura, focused on operations, customer success, scalable systems, and customer success and operations support.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## GitHub Pages deployment

This repository is deploy-ready for GitHub Pages via `.github/workflows/deploy.yml`.

1. Push the `main` branch to GitHub.
2. In repository settings, set **Pages → Source** to **GitHub Actions**.
3. The workflow installs dependencies with npm, builds the Vite app, and publishes `dist`.
4. `public/CNAME` configures the custom domain `www.jeselcura.me`.
5. `public/404.html` and the redirect snippet in `index.html` preserve client-side routes when visitors load deep links directly.

For a project page instead of a custom/root domain, set `VITE_BASE_PATH=/repository-name/` in the Pages workflow build step.

## SEO and routing notes

- Internal navigation uses React Router `Link`/`NavLink` components so links render crawlable `<a href>` elements while preserving client-side navigation.
- `public/sitemap.xml` lists the primary pages, blog posts, and case studies for crawler discovery.
- Direct deep links are supported for static hosting:
  - GitHub Pages uses `public/404.html` plus the redirect restoration script in `index.html`.
  - Netlify-style hosts can use `public/_redirects`.
  - Vercel can use `vercel.json`.
- If organic search becomes a primary business goal, consider adding static pre-rendering to this Vite app or migrating to a server-rendered/static-generated framework such as Next.js so crawlers receive route-specific HTML before JavaScript hydration.
