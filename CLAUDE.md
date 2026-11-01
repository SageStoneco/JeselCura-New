# Design Context

This project has impeccable design context. Read these before any UI work:

- **[PRODUCT.md](PRODUCT.md)** — strategy: register (`brand`), platform (`web`), users, positioning, conversion goal, brand personality, anti-references, design principles.
- **[DESIGN.md](DESIGN.md)** — visual system: colors, typography, elevation, components, do's and don'ts. Source of truth is the **Moonlit Tide** brand kit.

**In one line:** Jesel Cura is a fractional Customer Success & Operations consultant and host of The Young & Adulting Podcast. The site is a **bold, warm, colorful, but never chaotic** brand site (North Star *"Moonlit Tide"*) whose single goal is to convert qualified visitors into booked discovery calls.

**Brand kit essentials:**
- **Palette:** Deep Sea `#0F2C4C` (dark bands, headlines, footer) · Sunset Coral `#FF6B57` (the only action color: CTAs, links) · Mango `#FFB627` (highlights, tags, hover) · Seafoam `#7FD6C2` (stickers, data, success) · Moon Pearl `#F7F2E8` (ground) · Sand `#EEE6D6` (tints). Muted text = Muted Slate `#4A5E78`. For coral/seafoam *type* on light grounds use `coral-deep` `#B8361F` / `teal-deep` `#1E7565`.
- **Type:** Bricolage Grotesque condensed ALL-CAPS for hero/page/section titles with **one** Instrument Serif italic word (`.serif-accent`); Inter for body; IBM Plex Mono for metrics, tags, eyebrows.
- **Guardrails:** pair a number with a story and never invent numbers; plain/active/specific copy; bold is not gushing; no glassmorphism or blurred blobs; Moon Pearl ground with Deep Sea anchor bands.

Tokens live in `app/globals.css` (`@theme`; legacy names `plum`/`cloud`/`lavender`/`gold`/`teal` are aliases of the new palette). The logo stays the original JeselCura Signal Ring wordmark (`public/brand/`, referenced via `brand` in `src/content/site.ts`); do not re-tint it. Avoid: generic SaaS/corporate, cheap freelancer, loud agency, cold enterprise.
