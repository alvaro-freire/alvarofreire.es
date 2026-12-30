# alvarofreire.es

Personal website. Built with Next.js 16 and Tailwind CSS 4, blog in MDX.

**Live at [alvarofreire.es](https://alvarofreire.es)**

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack), React 19.3
- **Language**: JavaScript
- **Styling**: Tailwind CSS 4 (CSS-first theme in `app/globals.css`) with a custom design system ("Field telemetry")
- **Motion**: CSS + one small IntersectionObserver component; React `<ViewTransition>` for page changes. No animation library.
- **Blog**: MDX files in `content/posts/`, compiled with `next-mdx-remote/rsc` + `gray-matter`
- **Fonts**: Archivo (display), Instrument Sans (text), Spline Sans Mono (annotations), self-hosted and cut to what the site prints (`app/fonts/`)
- **Film**: a 30 s self-presentation drawn, scored and animated in code, in `film/` ([HyperFrames](https://github.com/heygen-com/hyperframes); see `film/README.md`)
- **Illustration**: the film's hand-written SVG drawings, served as static files
- **Theme**: Light/dark, system preference by default, manual toggle persisted in `localStorage`
- **Build**: Standalone output, fully static (blog included)
- **Node**: 22.x or higher

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Lint
npm run lint

# Production build
npm run build
npm run start
```

Open [http://localhost:3000](http://localhost:3000) to view locally.

## Writing a post

Add a `.mdx` file to `content/posts/` with frontmatter:

```yaml
---
title: 'Post title'
date: '2026-09-01'
description: 'One-line description.'
---
```

Add `draft: true` to keep it out of the listing, home, sitemap and RSS.
Then `npm run build` — posts are compiled statically. The Blog link in the
navigation and the "Writing" section on the home page appear automatically
with the first published post.

## Project Structure

```
app/
  layout.js            Root layout (fonts, metadata, nav, footer, JSON-LD, view transitions)
  globals.css          Design system + motion rules (single CSS file, Tailwind v4 @theme)
  page.js              Home (/)
  about/page.js        /about
  work/page.js         /work
  blog/page.js         /blog (listing)
  blog/[slug]/page.js  Blog posts (MDX)
  contact/page.js      /contact
  sitemap.js           Sitemap
  robots.js            robots.txt
  rss.xml/route.js     RSS feed
  opengraph-image.js   OG image via next/og
  scenes/[file]/       Static scene art (/scenes/<name>-day.svg, -night.svg)
  fonts/               Self-hosted Archivo subset (OFL) + regeneration notes
components/
  Film.js              Hero and player: the still and the video share one frame
  Navigation.js        Fixed nav with mobile menu + theme toggle
  Footer.js            Every page ends in Ares at night
  SectionAxis.js       Tick-marked section heading
  ThemeToggle.js       Light/dark switch
  scenes/              The film's places on the page: stages, art files, live marks
  MotionObserver.js    Scroll reveals + count-up (the only motion JS)
  Readout.js           Dark instrument panel for agent transcripts / records
  Schematic.js         Integration diagram in SVG
content/posts/         Blog posts (*.mdx)
lib/profile.js         Single source of truth: role, ventures, location, channels
lib/evidence.js        Verbatim content shown in readouts (from the public product sites)
lib/posts.js           Post loading (build-time only)
public/                Photo, favicons, webmanifest
```

## Design System

"Field telemetry", set down in the field: the site reads like a measuring
instrument — tick-marked axes, mono annotations, one signal-yellow data
trace — placed inside hand-drawn SVG scenes of the places the software runs
(a pasture in Lugo, a restaurant kitchen, a dental clinic after hours, the
ría from Ares). The light theme is each place's daytime hour, the dark theme
its night. Scene art is rendered to static SVG files at build time; only the
data marks are inline and animated. Colors are CSS variables with a light and
a dark palette (ear-tag signal yellow stays constant across both); fluid type
scale with `clamp()`. Motion follows one idea — an instrument powers on and
settles — and is gated behind JavaScript and `prefers-reduced-motion`. Full
token tables, scene rules, motion rules and content rules in `AGENTS.md`.

## Deployment

The site is configured for standalone builds (`output: 'standalone'` in `next.config.js`), which works well with Docker, Vercel, or any Node-based hosting. `/services` is permanently redirected to `/`.

## License

All content and copy are proprietary. Code structure is available under MIT for reference.
