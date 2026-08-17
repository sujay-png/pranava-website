# Pranava Builders & Developers — Website

A dark, editorial Astro site for Pranava Builders & Developers, built from the
two project brochures (Lotus Pearl, Lotus Gowri Shankar) and the reference
design shared for structure and tone.

## Getting started

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # outputs to /dist
npm run preview   # serve the production build locally
```

Requires Node 18.17+ (Node 22+ recommended).

## What's inside

- **Astro 7**, static output, View Transitions (`astro:transitions`) for
  smooth page-to-page navigation.
- **Content collections** (`src/content/projects/*.md`) — each project's
  copy, specs, unit-mix tables, and gallery live in frontmatter. Add a third
  project by dropping in a new `.md` file with the same schema
  (`src/content.config.ts`) — a dedicated page is generated automatically at
  `/projects/<filename>`.
- **Logo** (`src/components/Logo.astro`) — the stag crest is hand-built as
  SVG path data (`src/lib/stag-paths.json`), not a raster image, so it stays
  crisp at any size and recolors with a single CSS gradient.
- **Real photography** — all interior/exterior images were extracted and
  cropped from the two source brochures (`src/assets/images/`), not stock
  photos.
- **Animation** — scroll reveals, staggered grids, animated stat counters,
  a magnetic-hover CTA, an image wipe-reveal, a smooth CSS-grid accordion
  for specifications, and a lightbox gallery. All defined in
  `src/scripts/interactions.js` and re-initialized on every view-transition
  navigation.

## Things to double-check before launch

1. **Contact email.** The brochures only listed Lotus Properties' own email
   (`info@lotusproperties.co.in`). I used a placeholder,
   **`info@pranavabuilders.in`**, in the footer and contact page instead of
   attributing a partner company's address to Pranava. Replace it with the
   real one in `src/components/Footer.astro` and `src/pages/contact.astro`.
2. **Phone / office address.** Reused from the shared office listed in both
   brochures (Kushe Sadan, PVS Junction, Kodialbail). Confirm this is the
   correct address for Pranava's own site.
3. **Contact form.** It currently opens the visitor's email client via a
   `mailto:` link (no backend required). If you want real form submissions
   (e.g. into an inbox or CRM), wire `src/pages/contact.astro`'s submit
   handler to a service like Formspree, Getform, or a simple serverless
   function.
4. **Status labels.** Both projects are marked `"Delivered"` in their
   frontmatter (`src/content/projects/*.md`) since the brief described them
   as completed work — change to `"Ongoing"` / `"Upcoming"` etc. if that's
   not accurate.

## Project structure

```
src/
  assets/images/       extracted + optimized brochure photography
  components/          Header, Footer, Logo, ProjectCard, Lightbox
  content/projects/     Lotus Pearl & Lotus Gowri Shankar data (Markdown + frontmatter)
  content.config.ts     content collection schema
  layouts/Layout.astro  fonts, meta, header/footer shell, view transitions
  lib/stag-paths.json   generated SVG path data for the logo mark
  pages/
    index.astro          Home
    about.astro           About
    contact.astro          Contact (mailto form + map)
    projects/index.astro    Projects listing
    projects/[slug].astro    Dedicated project detail page (dynamic route)
  scripts/interactions.js  all client-side motion/interaction logic
  styles/global.css         design tokens (colors, type, spacing) + base styles
```
