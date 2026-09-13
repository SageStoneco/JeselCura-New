# Jesel Cura

The Jesel Cura consulting site: a Next.js App Router project deployed on Vercel at
`https://www.jeselcura.me`.

## Local development

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

## Checks

```bash
pnpm lint                 # tsc --noEmit
pnpm test:preservation    # route, contact-form and house-style guards
pnpm build                # next build
pnpm start                # serve the production build
```

## Environment variables

The contact form posts to the `/api/contact` route handler, which sends through
[Resend](https://resend.com). Without these set, the form returns a clear error
telling the visitor to email directly rather than silently dropping the message.

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | yes, for delivery | Resend API key. |
| `CONTACT_FROM_EMAIL` | yes, for delivery | Sender address on a domain verified in Resend. |
| `CONTACT_TO_EMAIL` | no | Where enquiries land. Defaults to `contactInfo.email`. |

Set all three in Vercel under Project Settings to Environment Variables, for
Production and Preview.

## Conventions

- **Routes** are declared once in `src/content/routes.ts`. The sitemap
  (`app/sitemap.ts`) and `llms.txt` (`app/llms.txt/route.ts`) are both generated
  from it, so they cannot drift. Do not add a static `public/sitemap.xml`,
  `public/robots.txt` or `public/llms.txt`: files in `public/` shadow these
  routes and go stale silently.
- **Renamed slugs** need a permanent redirect in `next.config.ts`.
- **Fonts** are self-hosted at build time by `next/font` in `app/layout.tsx`.
  Do not add a `fonts.googleapis.com` stylesheet link; the CSP no longer allows
  external font hosts.
- **Colour** comes from the tokens in `app/globals.css`. Signal Coral is the one
  action colour, but `#FF5D73` carries white text at only 2.97:1, so
  `.button-primary` sets an Ink Plum label (5.99:1). Use `--color-coral-deep`
  and `--color-teal-deep` wherever coral or teal is *type* on a light ground.
- **The one CTA** is the `BookCall` component. It owns the label, the Cal.com
  destination and the `book_call_click` analytics event.
- **Images** in `public/images/` must ship without EXIF. Strip metadata before
  committing; the portraits previously published GPS coordinates.
- **House style**: no em or en dashes in `app/` or `src/` source.
  `pnpm test:preservation` enforces this.

## Deployment

Vercel builds from the connected production branch using `pnpm build`. The apex
domain redirects to `www`. Security headers, the CSP and all redirects live in
`next.config.ts`.
