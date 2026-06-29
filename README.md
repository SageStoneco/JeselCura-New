# Jesel Cura Portfolio

A polished React/Vite portfolio for Jesel Cura, focused on operations, customer success, scalable systems, and customer success and operations support.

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

## Vercel deployment

This repository is configured for Vercel with `vercel.json`.

1. Import the repository into Vercel.
2. Use the included project settings:
   - Framework: Vite
   - Install command: `pnpm install --frozen-lockfile`
   - Build command: `pnpm build`
   - Output directory: `dist`
3. Add the production domain in Vercel as `www.jeselcura.me`.
4. Configure the apex domain `jeselcura.me` to redirect to `https://www.jeselcura.me` using the included Vercel redirect rule.
5. Deploy from the connected production branch.

GitHub Pages deployment has been removed. Do not use a GitHub Pages workflow, `public/CNAME`, or GitHub Pages 404 redirect shim for this site.

## SEO and routing notes

- Internal navigation uses React Router `Link`/`NavLink` components so links render crawlable `<a href>` elements while preserving client-side navigation.
- `public/sitemap.xml` lists the primary pages, blog posts, and case studies for crawler discovery.
- `scripts/prerender-seo.mjs` creates route-specific static HTML in `dist/` during `pnpm build`, so Vercel can serve SEO-ready pages directly.
- `vercel.json` keeps canonical URL handling on Vercel with clean URLs, no trailing slashes, and redirects from `jeselcura.me` to `www.jeselcura.me`.
