# IchigoSky21 — Portfolio (Next.js)

The brick-themed portfolio of Emmanuel (IchigoSky21), rebuilt with Next.js and Motion.
It looks the same as the static version, with smoother, physics-based motion on top.

## What's new compared with the static site

- **Bricks with real weight.** Hero bricks drop with a spring and bounce slightly when they land. Tap one to change its colour; with a mouse you can drag it and it snaps back into place.
- **Cards that open into details.** A project card grows into its Details panel and shrinks back when closed. Certificate thumbnails grow into the full certificate the same way.
- **Filters that slide.** Project cards move to their new places when you switch filters or show more.
- **Live GitHub numbers.** Project cards show how many commits I made, the main language, and stars once there are any. The data comes from the GitHub API and is cached, refreshing in the background about once an hour, so visitors never wait for GitHub.
- **Text that moves with purpose.** Headlines rise word by word, and the About text lights up as you scroll.
- **Scroll building.** The plates between sections are laid stud by stud, and a small brick tower grows next to the Experience timeline (wide screens).
- **Cards that tilt.** Project, credential, skill, and experience cards lean toward the mouse.
- **Content in data files.** Projects, experience, credentials and skills live in `src/content/`, so adding an item doesn't mean touching the page.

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
  lib/
    github.ts         Live GitHub data (cached, refreshed about hourly)
  content/
    projects.ts       Projects, filters, how many show at first
    profile.ts        Site links, photos, experience, credentials, skills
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

**Add a project:** copy one object in `src/content/projects.ts`. Put its screenshot (1000x500 WebP) in `public/images/`. Set `commits` to your current number of commits in the repo; it is the fallback for the live number. The Details pop-up shows `detail.about`, plus `highlights` and `role` if you add them.

**Add a credential:** add an object to `credentials` in `src/content/profile.ts` (newest first) with an uncropped image about 1600px wide in `public/images/certs/`. Add `verify` only for a link anyone can open.

**Add your photos:** save `public/images/me.webp` (square, about 600x600) and `public/images/campus.webp` (4:3, about 900x675), then set `photo` and `campusPhoto` in `src/content/profile.ts`.

## Live GitHub data

`src/lib/github.ts` reads each project's `repo` link and fetches its stats from the GitHub API. Results are cached with `"use cache"` and `cacheLife("hours")`: the page is served from the cache, and a fresh copy is fetched in the background at most about once an hour. If GitHub is unreachable, cards show the `commits` number written in `projects.ts` instead.

It needs no setup. Optionally, to avoid GitHub's limit for anonymous requests (60 per hour per IP address, shared on Vercel), add an environment variable in Vercel under **Settings → Environment Variables**:

| Name | Value |
|---|---|
| `GITHUB_TOKEN` | A GitHub fine-grained personal access token with **Public repositories (read-only)** access and no other permissions |

Then redeploy.

## Deploy on Vercel

1. Push this project to a new GitHub repository.
2. Sign in at [vercel.com](https://vercel.com) with GitHub, choose **Add New → Project**, and import the repository. Vercel detects Next.js; keep the default settings and press **Deploy**.
3. After the first deploy, copy the address Vercel gives you and set it as `url` in `src/content/profile.ts` (used for link previews), then push again.

Every push to `main` deploys automatically, and every pull request gets its own preview link.

