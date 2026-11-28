# XporateGrowth — React website

Responsive React 18 + Vite website, adapted from the supplied previous Marklab recreation and the latest gradient screenshots. All illustration assets are local; Google Fonts loads Inter and Instrument Serif with system fallbacks. The logo is an original SVG mark, inspired by the supplied circular gradient treatment.

## Local development

Requires Node.js 20+ (22 recommended).

```sh
npm install
npm run dev
```
Open the local URL Vite prints (normally http://localhost:5173).

```sh
npm run build
npm run preview
```

## Pages
- `/` — all homepage sections, including comparison, FAQ and closing CTA
- `/about`, `/services`, `/works`, `/pricing`, `/blog`, `/contact`
- `/services/:slug` — six service details
- `/works/:slug` — five illustrative project details
- `/blog/:slug` — three full articles
- `/pricing/:slug` — three plan details
- `/privacy`, `/style-guide`, and a not-found page

Routing uses React context and the History API. Direct page navigation requires SPA fallback. Deploy to Vercel (Vite preset, output `dist`) or Netlify (`public/_redirects` provided). On other hosts, configure unknown routes to serve `index.html`.

## Customize
- `src/data.js`: service, project, article and plan content
- `src/Sections.jsx`: homepage sections
- `src/main.jsx`: layout, routes, shared components, forms
- `src/styles.css`: design system, gradients and responsive rules
- `public/assets/logo-mark.svg`: brand icon

Copy `.env.example` to `.env.local` and set `VITE_CONTACT_EMAIL` to your real public business email. Restart Vite. Forms prepare mailto drafts; actual lead delivery, calendar booking, payment processing and newsletter subscriptions are not integrated. Basket saves project interests locally, not orders. Project examples are explicitly illustrative; testimonials are placeholders and should be replaced with approved client quotes. Pricing is quote-based, not actual listed fees. Remove or update the privacy notice before production, depending on your real data processing. The source contains no Webflow runtime.

## Verification
The project source can be syntax-checked locally. This environment cannot reach the npm registry, so installing the pinned dependency families and running the Vite production build must be done on your machine.
