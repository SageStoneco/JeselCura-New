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
[ZeptoMail](https://www.zoho.com/zeptomail/), Zoho's transactional email service.
Without these set, the form returns a clear error telling the visitor to email
directly rather than silently dropping the message.

| Variable | Required | Purpose |
| --- | --- | --- |
| `ZEPTOMAIL_TOKEN` | yes, for delivery | The Mail Agent's Send Mail Token. The `Zoho-enczapikey ` prefix is optional: paste the console value with or without it. |
| `CONTACT_FROM_EMAIL` | yes, for delivery | Sender address on a domain verified in ZeptoMail. |
| `CONTACT_TO_EMAIL` | no | Where enquiries land. Defaults to `contactInfo.email`. |
| `ZEPTOMAIL_API_URL` | no | Only if the ZeptoMail account is outside the US data centre. Defaults to `https://api.zeptomail.com/v1.1/email`; use the matching `.eu`, `.in`, `.com.au`, `.jp`, `.ca` or `.sa` host otherwise. A bare host (`api.zeptomail.eu`) is accepted: the scheme and the `/v1.1/email` path are filled in. Leave it unset for a US account rather than setting it to the default. |

Verify the token and sender before deploying:

```bash
curl -i https://api.zeptomail.com/v1.1/email \
  -H "Authorization: Zoho-enczapikey $ZEPTOMAIL_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "from": { "address": "'"$CONTACT_FROM_EMAIL"'" },
    "to": [{ "email_address": { "address": "'"$CONTACT_TO_EMAIL"'" } }],
    "subject": "ZeptoMail check",
    "textbody": "Delivery works."
  }'
```

A `201` means the Mail Agent, token and sender domain all line up. A `401` is the
token; a `4xx` naming `from` is an unverified sender domain. When the route
handler gets a non-2xx it logs ZeptoMail's whole error body, so check the Vercel
function logs for `[contact] ZeptoMail responded`.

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
  destination and the `book_call_click` analytics event. Clicking it opens the
  Cal.com calendar in the shared `BookingDialog`, which `app/layout.tsx` mounts
  once; the `href` stays a real Cal.com URL so middle clicks, crawlers and a
  failed hydration all still work. The embed script loads from `app.cal.com`
  only when someone opens the dialog, so no page pays for it up front. The
  Cal.com hosts are allowed in the CSP (`script-src`, `connect-src`,
  `frame-src`) in `next.config.ts`: adding another third party means adding it
  there too.
- **Images** in `public/images/` must ship without EXIF. Strip metadata before
  committing; the portraits previously published GPS coordinates.
- **House style**: no em or en dashes in `app/` or `src/` source.
  `pnpm test:preservation` enforces this.

## Deployment

Vercel builds from the connected production branch using `pnpm build`. The apex
domain redirects to `www`. Security headers, the CSP and all redirects live in
`next.config.ts`.
