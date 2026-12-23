# IchigoSky21 — Portfolio (Next.js)

The brick-themed portfolio of Emmanuel (IchigoSky21), rebuilt with Next.js and Motion.
It looks the same as the static version, with smoother, physics-based motion on top.

## What's new compared with the static site

- **Bricks with real weight.** Hero bricks drop with a spring and bounce slightly when they land. Tap one to change its colour; with a mouse you can drag it and it snaps back into place.
- **Cards that open into details.** A project card grows into its Details panel and shrinks back when closed. Certificate thumbnails grow into the full certificate the same way.
- **Filters that slide.** Project cards move to their new places when you switch filters or show more.
- **Content in data files.** Projects, experience, certifications and skills live in `src/content/`, so adding an item doesn't mean touching the page.

Animations follow the visitor's "reduce motion" setting, and mouse-only effects (tilt, magnetic buttons, dragging) are off on touch screens.

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router, TypeScript)
- [Motion](https://motion.dev) for animation, loaded with `LazyMotion` so it doesn't slow the first load
- Plain CSS (`src/app/globals.css`), self-hosted variable fonts via `next/font/local`
- Images through `next/image` (AVIF/WebP, sized per device)

## Project structure

```
src/
  app/
    layout.tsx        Fonts, metadata, theme script
    page.tsx          Page layout (which sections, in what order)
    globals.css       All styles
    fonts/            Fredoka, Figtree, JetBrains Mono
  components/         Header, Hero, Projects, Certifications, Modal, ...
  content/
    projects.ts       Projects, filters, how many show at first
    profile.ts        Site links, photos, experience, certifications, skills
public/
  images/             Project screenshots and certificates
  og-image.png        Link preview image
```

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit the content

**Add a project:** copy one object in `src/content/projects.ts`. Put its screenshot (1000x500 WebP) in `public/images/`. The Details pop-up shows `detail.about`, plus `highlights` and `role` if you add them.

**Add a certification:** add an object to `certifications` in `src/content/profile.ts` (newest first) with an uncropped image about 1600px wide in `public/images/certs/`. Add `verify` only for a link anyone can open.

**Add your photos:** save `public/images/me.webp` (square, about 600x600) and `public/images/campus.webp` (4:3, about 900x675), then set `photo` and `campusPhoto` in `src/content/profile.ts`.

## Deploy on Vercel

1. Push this project to a new GitHub repository.
2. Sign in at [vercel.com](https://vercel.com) with GitHub, choose **Add New → Project**, and import the repository. Vercel detects Next.js; keep the default settings and press **Deploy**.
3. After the first deploy, copy the address Vercel gives you and set it as `url` in `src/content/profile.ts` (used for link previews), then push again.

Every push to `main` deploys automatically, and every pull request gets its own preview link.

