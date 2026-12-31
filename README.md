# Vermeil — Creative Digital Studio (front-end)

"Vermeil" is a working brand name. Change it, and the contact details, in `src/content/site.ts`.

## Run locally
    npm install
    npm run dev       # local development server
    npm run build     # single-file production build in dist/

## Where things live
    src/content/      studio details, services, projects, process (edit copy here)
    src/three/        hero 3D scene and its procedurally drawn textures
    src/sections/     homepage sections
    src/pages/        the pages, case study template and admin UI
    src/visuals/      service card experiences and concept project artwork
    src/components/   navigation, footer, preloader, cursor, shared UI
    src/styles/       component styles (design tokens are in src/index.css)
    src/lib/          router, motion (GSAP + Lenis), hooks, local inquiry storage

## Routes
`#/`, `#/services`, `#/work`, `#/work/<slug>`, `#/about`, `#/process`, `#/pricing`, `#/contact`,
and `#/admin` (not linked anywhere on the site).

## Before going live
- Replace the placeholder email, phone, location, hours and social links.
- All projects are labelled studio concepts. Swap in real work and screenshots, then set `concept: false`.
- The contact form does not send anything yet. It saves to this browser and offers email / copy.
- `#/admin` has no authentication. Protect it (or remove it) before deploying.
- Awards and testimonials are intentionally empty until real ones exist.
