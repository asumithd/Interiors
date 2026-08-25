# V4U Interiors — Demo Website

A premium, responsive business website for **V4U Interiors**, an interior design
studio in Tirunelveli, Tamil Nadu. Built as a client proposal demo (₹15,000 package).

## Tech Stack

- Angular 22 (standalone components, signals, new control flow)
- TypeScript, HTML5, CSS3 — no external UI framework
- Angular routing with anchor scrolling
- Deploy-ready for Vercel

## Quick Start

```bash
npm install
npm start        # dev server → http://localhost:4200
npm run build    # production build → dist/v4u-interiors/browser
```

## Project Structure

```
src/app/
├── config/business.config.ts   ← ALL business content lives here
├── shared/
│   ├── icon.ts                 ← lightweight inline SVG icon component
│   └── reveal.directive.ts     ← scroll-reveal animation directive
├── pages/home/                 ← composes all sections
└── components/
    ├── navbar/  hero/  about/  services/  projects/
    ├── why-choose-us/  process/  testimonials/
    └── cta/  contact/  footer/  whatsapp-button/
```

## Reusing for Another Client

1. Edit `src/app/config/business.config.ts` — name, phone, WhatsApp number,
   services, projects, testimonials, socials.
2. Optionally adjust brand colors in `src/styles.css` (`:root` variables).
3. Update title/meta tags in `src/index.html`.

## Backend Integration (Contact Form)

The enquiry form uses a `FormGroup` and is API-ready. In
`components/contact/contact.ts`, replace the simulated `setTimeout` in
`onSubmit()` with a real POST call:

```ts
this.http.post('/api/enquiries', this.form.getRawValue()).subscribe(...);
// Payload: { name, phone, email, message }
```

## Deploy to Vercel

```bash
npm i -g vercel
vercel          # from the project root
```

`vercel.json` is preconfigured (SPA rewrites + output directory). Or import the
repo at vercel.com — the Angular preset is auto-detected.

## Demo Content Notice

This is a sales demo. Stats, projects and testimonials are clearly marked
placeholder content ("Demo Customer", "Demo Projects") and must be replaced with
real business data before going live. Images are royalty-free Unsplash photos.

---

© 2026 V4U Interiors. All Rights Reserved.
"# Interiors" 
