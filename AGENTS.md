# AGENTS.md

## Overview

Personal website for Álvaro Freire at `alvarofreire.es`. It says clearly **what he does**: what each product is for, which part of it is his, how it is built and where it stands. It does not sell him: his words are "I want to just clearly show what do I do, not sell my image". So:

- **Products, users and team come first.** The cow is not the user: the farmer is. RUMI is built by "more than ten engineers", without a more exact number, and they build the **hardware and the software**.
- **Nothing that puts him in the middle.** No "founding member", "I co-founded", "I lead", "I run", "what I bring", no years of experience added up, no title on the home page, no portrait there, nobody standing in the harbour who is him. The title and "co-founder" appear once each, in the work history on `/about`. Shared work is "I work on", "I've helped with", "we".
- **Facts over adjectives and over principles.** What it does, for whom, a number if it is verified. No "how I work" manifesto, no praise of the site's own honesty, no "real" on everything. A sentence a farmer would understand goes before the one with the tools in it.
- He is "a member" of The Atlantic Community: once on the home page, once on `/about`, no more than that.
- American spelling. First person, sober, build-in-public. His name and job stay out of the film.
Fully static site — no backend, no dynamic data fetching. All pages (including blog posts) are rendered at build time. Not a client-acquisition site: there is no services page and no lead-capture CTAs — do not reintroduce them.

## Setup & Development Commands

```bash
# Install dependencies
npm install

# Start local dev server (http://localhost:3000)
npm run dev

# Production build (outputs standalone bundle)
npm run build

# Serve the production build locally
npm run start

# Run ESLint across the project
npm run lint
```

**Requirements**: Node >= 22 (pinned in `package.json` engines).

## Tech Stack

| Layer        | Choice                                                           |
|--------------|------------------------------------------------------------------|
| Framework    | Next.js 16, App Router, Turbopack (`next build` default)        |
| Language     | JavaScript — no TypeScript                                      |
| UI           | React 19.3, Server Components by default                        |
| Blog         | MDX files in `content/posts/`, compiled with `next-mdx-remote/rsc` + `gray-matter` |
| Styling      | Tailwind CSS 4 (CSS-first `@theme` in `app/globals.css`, `@tailwindcss/postcss`) |
| Animations   | CSS + one IntersectionObserver component (`MotionObserver`); React `<ViewTransition>` for page changes. No animation library. |
| Film         | 30 s self-presentation, `film/` (HyperFrames composition, own toolchain, not a dependency of the site) → `public/film/` |
| Illustration | The film's hand-authored SVG drawings (`film/art/*.mjs`), turned into static scene files at build time (`components/scenes/`). No raster art, no image generation. |
| Fonts        | All self-hosted via `next/font/local` and cut by `app/fonts/subset.py` to the weights, widths and characters the site prints: Archivo Expanded (display, 700–800), Instrument Sans (text, 400), Spline Sans Mono (annotations, 400), plus Archivo condensed for figures (not preloaded). `archivo-expanded-800.ttf` is only for the OG image (satori can't read woff2) |
| Theming      | Light/dark via CSS variables — system preference by default, manual override persisted in `localStorage` |
| Linting      | ESLint 9 (flat config) with `eslint-config-next/core-web-vitals` |
| Build output | Standalone (`next.config.js` -> `output: 'standalone'`)         |
| Path alias   | `@/*` maps to project root (`jsconfig.json`)                    |

Dependencies are intentionally minimal: `next`, `react`, `react-dom`, `next-mdx-remote`, `gray-matter`, plus `tailwindcss`, `@tailwindcss/postcss`, `eslint`, `eslint-config-next` as dev dependencies — nothing else. If token-level syntax highlighting is ever wanted for code blocks, the approved path is `rehype-pretty-code` + `shiki` plugged into `MDXRemote`'s `options.mdxOptions.rehypePlugins`; until then code blocks are styled with CSS only.

Known debt: `next-mdx-remote` is archived upstream (April 2026). It builds fine under Turbopack today; if it ever breaks, the drop-in replacement is `next-mdx-remote-client`.

## File Structure

```
app/
  layout.js            Root layout: fonts, metadata (title template, OG), JSON-LD Person,
                       init script (theme + html.js), skip link, <Navigation />,
                       <main id="main"> wrapped in <ViewTransition>, <Footer />, <MotionObserver />
  globals.css          Design system: tokens (@theme), base, utilities, components, motion rules
  page.js              Home (/): the film's day. Cow + player, RUMI (the herd, the farmer), Also running,
                       Trazea, The Atlantic Community + 1hack, Aurasia,
                       the three users, [Writing]
  not-found.js         404: the same cow, collar off
  about/page.js        /about: a short bio and a small photo, the way so far (work and studies on one line), HackUDC, community
  work/page.js         /work: what each thing is for, his part and where it stands. RUMI from above, CoWtrol, agents and automation, Trazea, Aurasia, side projects
  blog/page.js         /blog: post listing (minimal placeholder while there are no posts)
  blog/[slug]/page.js  Blog post: generateStaticParams + MDXRemote + JSON-LD BlogPosting
  contact/page.js      /contact: Ares itself, the address in its sky, then the channels from lib/profile.js (no form)
  sitemap.js           Sitemap incl. published posts
  robots.js            robots.txt
  rss.xml/route.js     Static RSS feed built from published posts
  opengraph-image.js   OG image (1200×630) with next/og: the cow by day + headline from lib/profile.js
  scenes/[file]/route.js  Static art files /scenes/<layer>-day.svg and -night.svg (force-static)
components/
  Film.js              The player ('use client'): the hero drawing and the video share one frame
  Navigation.js        Fixed top nav with mobile hamburger + <ThemeToggle /> ('use client'; receives `links`)
  Footer.js            Every page ends in Ares at night: the place and its name, email, links (Server Component; receives `links`)
  SectionAxis.js       Section heading on a tick-marked axis; the ticks draw in on reveal
  ThemeToggle.js       Light/dark toggle ('use client'); icon swap is pure CSS, no render state
  MotionObserver.js    The only scroll JS: marks [data-reveal] elements revealed, counts [data-count] up,
                       sets `data-night` on the header while an .after-dark section is under it
  Ticket.js            A record as a paper ticket (Trazea scan)
  WallTalk.js          An agent conversation set large, straight on the night (Aurasia demo)
  Readout.js           A published record, key by key (the Aurasia comparison)
  Schematic.js         What feeds a system and what runs on it (CoWtrol)
  scenes/              The film's places on the page (see "Scenes" below):
    Stage.js           Full-bleed place with a name standing in it: back art, name, front art, live marks
    Art.js             One art layer: a <picture> per hour + forced-theme images
    live.js            The live layers: collars, tracks, OCR brackets, phone screen
    plates.mjs         Every art layer: which drawings, which crop (`boxes`), how it is re-inked at night
    print.mjs          Film art → standalone SVG: dot-pattern stipple, outlined lettering, `night()`
    markup.js          Minimal JSX → SVG markup serializer (live layers are inlined as one string)
film/                  The film's source: drawings, composition, narration, score, render script (see film/README.md)
content/
  posts/               Blog posts (*.mdx), frontmatter: title, date, description, draft
lib/
  posts.js             getAllPosts / getPostBySlug / formatDate (fs + gray-matter, build-time only)
  profile.js           Single source of truth for role, ventures, location, age, contact channels,
                       hero headline (`headlineLines`) and the closing line (`why`)
  film.js              Title, chapters and transcript of the film (player, transcript, VideoObject JSON-LD)
  evidence.js          Verbatim content shown as evidence, copied from the public product sites, never invented
app/fonts/             Self-hosted font subsets (woff2), `subset.py` that cuts them, OG-only ttf, OFL licenses
app/icon.svg           Brand icon (ink square, yellow trace). The PNG app icons in
                       public/ (android-chrome-*, apple-touch-icon, favicon.ico) are
                       rendered from this file; regenerate them together if it changes
public/
  film/                Encoded film: wide.* (16:9) and tall.* (4:5, phones and upright tablets), and the same in Spanish (wide-es.*, tall-es.*), in AV1/WebM and H.264/MP4; posters, captions.en.vtt and captions.es.vtt
  photo, app icons, webmanifest
audit-antes/, audit-despues/   Screenshot + Lighthouse audits (git-ignored, regenerate with Playwright)
```

## Blog

- Posts live in `content/posts/*.mdx`. Frontmatter: `title`, `date` (`YYYY-MM-DD`), `description`, optional `draft: true`.
- `draft: true` posts are excluded everywhere (listing, home, sitemap, RSS, static params). `hello-world.mdx` is a permanent draft used to smoke-test the pipeline — leave it as `draft: true`.
- **While there are no published posts, the blog is hidden from the navigation and the footer, and the home "Writing" section is not rendered.** This is automatic: `app/layout.js` computes `hasPosts` from `getAllPosts()` and filters the nav links; `app/page.js` renders the section only when `posts.length > 0`. `/blog`, `/rss.xml` and the sitemap entry stay live. Publishing the first post brings everything back without code changes.
- Posts are read with `fs` only at build time (`lib/posts.js`). Never read them at request time — `output: 'standalone'` does not copy `content/` into the runtime bundle. After adding a post, verify with `npm run build && npm run start`.
- `formatDate` formats in UTC on purpose: frontmatter dates are calendar days parsed as UTC midnight, and a build server west of Greenwich would otherwise print the previous day.
- Post body styling comes from `.prose-post` in `globals.css` (there is no typography plugin).
- `lib/posts.js` computes `readingMinutes` (words / 220) — shown as instrument meta next to the date on the home list, blog listing and post header.

## Changing the current role, ventures or channels

Everything that asserts the current job, ventures, location and contact channels flows from `lib/profile.js`:

| Field | Consumed by |
|---|---|
| `headlineLines` | Home hero `<h1>`, one line per entry from `md` up (break where the thought breaks); OG image. `profile.headline` is the joined string |
| `role`, `roleSince`, `company` | The title: about experience (first entry) and JSON-LD `jobTitle`, nowhere else. The company: hero line, RUMI, JSON-LD `worksFor` |
| `ventures[]` (`name`, `url`, `role`, `since`, `status`) | Hero line (names), home and /work links and dates, about experience. `role: null` means no title is claimed: /about says "On my own time" |
| `location` (`town`, `region`, `coords`, `tz`) | Footer (the town is the name standing in its sky), contact, about, JSON-LD address |
| `community` (`name`, `url`, `event`) | The Atlantic Community: home section, about (list), JSON-LD `memberOf`. No role in it is claimed |
| `age` | About bio |
| `channels[]` (`public` flag) | `/contact` and footer show `public: true` only; JSON-LD `sameAs` lists every http channel (Instagram is `public: false` on purpose: entity identity for machines, not a human contact channel) |
| `why` | The closing statement on the home page: the three people, and who the software is for. No riddle: Álvaro found "get through a busy Tuesday without noticing it" and "that's the test" weird |

When the role changes:

1. **`lib/profile.js`** — update `role`, `roleSince`, `company`, `ventures`.
2. **`app/about/page.js`** — `way` is built from `profile` for the current role and ventures. One stop per place, with every role held there in `dates` (newest first); `now: true` rings what still goes on. A new job goes on top, and the old one loses `now` and gets an end date. The bio prose is role-independent by design — verify it stays that way.
3. **`app/page.js`** — the five `readings` under the herd are facts about RUMI, not about him: one under each cow's collar (`HERD` in `components/scenes/plates.mjs`; the column widths of `.readings` are the collars' x). The film doesn't state the role, so it stays as it is.
4. **`app/work/page.js`** — close the CoWtrol period (`2022 to present`) if applicable. Case studies are already written as historical facts; the Aurasia entry is a *status* (in testing), not a result.
5. Rebuild and regenerate: `npm run build` (the OG image is rebuilt automatically).

## Coding Conventions

- **No TypeScript.** Plain JavaScript only.
- **No semicolons.** Matches existing codebase style.
- **`@/` path alias** for all imports from project root.
- **PascalCase** for component filenames and exports.
- **`next/link`** for internal navigation; bare `<a>` only for external links.
- **External links** always include `target="_blank" rel="noopener noreferrer"`.
- **`react/no-unescaped-entities`** is disabled — apostrophes and quotes are used directly in JSX.
- **All custom styles** go in `app/globals.css` — never create additional CSS files.
- **Motion** follows the policy below. No new animation without a reason that fits "power on and settle".

## Page Conventions

`<Navigation />`, the skip link, `<main id="main" className="... pt-16">` and `<Footer />` all live in `app/layout.js`. Pages return **sections only**:

```jsx
import SectionAxis from '@/components/SectionAxis'

export const metadata = {
  title: 'Page Name', // layout template appends ", Álvaro Freire"
  description: '...',
}

export default function PageName() {
  return (
    <>
      <section className="pt-16 md:pt-24 pb-14 md:pb-20">
        <div className="container-wide">
          <h1 className="heading-1">Page Name</h1>
          <p className="text-lead text-primary mt-6 max-w-[44ch]">One or two sentences.</p>
        </div>
      </section>
      <section className="pb-20 md:pb-28">
        <div className="container-wide">
          <SectionAxis label="Section name" />
          {/* rows: <article data-reveal style={{ '--i': i }}> … */}
        </div>
      </section>
    </>
  )
}
```

Key rules:

- **Never import `<Navigation />` or render `<main>`/`<Footer />` in a page** — they come from the layout.
- Sections open with `<SectionAxis label="Name" />` (heading + tick-marked axis) or with a `<Stage>`, never with a bare rule, a kicker label or a number (the sections are not a sequence).
- Page `metadata.title` is the short name only; the layout's `title.template` adds the suffix.
- Pages are Server Components. Only add `'use client'` to leaf components that need browser APIs. Scenes are Server Components too: their art never reaches the HTML (static files) and their small live layer is inlined as one markup string via `markup()`.
- Never put `data-reveal` on anything in the hero or above the fold on a typical viewport — the LCP element must never start hidden.

## Linting

ESLint 9 with flat config (`eslint.config.mjs`), using the flat preset exported by `eslint-config-next/core-web-vitals` directly (no `@eslint/eslintrc`).

**ESLint stays on 9.x on purpose.** `eslint-config-next` parses JavaScript with the `@babel/eslint-parser` bundled inside Next, and depends on `eslint-plugin-react` 7.37.x (the latest release); neither implements the ESLint 10 API (`scopeManager.addGlobals`, `context.getFilename` removal). Revisit when `eslint-plugin-react` publishes ESLint 10 support.

Always run `npm run lint` before considering a change complete. Fix any errors you introduce. `react-hooks/set-state-in-effect` is active: never call a state setter synchronously inside an effect — handle the event where it happens instead (e.g. close the mobile menu from the link's `onClick`).

## Design System — "Field telemetry"

The film is the art direction. It follows one day through the places the software runs (dawn on a farm in Abadín, midday in a kitchen, 23:47 in a clinic, night in Ares) with one yellow line through all of them, and the home page is that same day scrolled: a cow with a collar looking at you, then each name standing full-bleed in its place and in the order of the light: RUMI at dawn, Trazea at midday, the Torre de Hércules at sunset (The Atlantic Community), Aurasia at 23:47; then the people who use the products, then the harbour. Between places the page is paper: big Archivo, plain text, one instrument detail (ticks on an axis). Light theme is each place by day and dark theme is its night; the clinic and Ares are night in both. The coast is not in the film: it was drawn for the site, in the same hand.

### Colors (`app/globals.css`)

Tailwind v4 is configured in CSS. Each color exists as a per-theme RGB triplet (`--color-*-rgb`, defined on `:root` and redefined for dark) and is mapped to a Tailwind color inside `@theme inline` as `rgb(var(--color-*-rgb))`. Because the mapping is `inline`, utilities resolve the triplet at the element, so opacity modifiers keep working (`text-accent/30`, `bg-background/85`, `bg-primary/6`) via `color-mix()` and the values swap per theme. Inside plain CSS use `var(--color-border)`; for alpha use `--alpha(var(--color-primary) / 45%)`. The default Tailwind palette is disabled (`--color-*: initial`).

| Token        | Light     | Dark      | Usage                                                  |
|--------------|-----------|-----------|----------------------------------------------------------|
| `background` | `#F2F3EF` | `#10130F` | Page background — fog (light) / near-black ink (dark)  |
| `primary`    | `#171B18` | `#EDEEE8` | Headings, body emphasis   |
| `secondary`  | `#5B6159` | `#969D91` | Secondary text                                          |
| `accent`     | `#2E4B3C` | `#82BD9A` | Links, active nav, structural accents (brighter in dark for contrast) |
| `signal`     | `#E8B931` | `#E8B931` | **Ear-tag yellow, constant across themes. Data marks ONLY**: the track, collar fixes, the OCR read, the Ares fix, the film's progress, data-mark ticks, active-nav underline, selection, the agent's lines, schematic lines. (The cow's ear tag is drawn in it because that is where it comes from.) Never the sun, sky, windows or lamps. Never body text, never large fills, never buttons. |
| `border`     | `#DCDFD6` | `#2A2F27` | Grid — axes, ticks, borders                            |
| `surface`    | `#FFFFFF` | `#1A1E16` | Featured panels (Selected work cards, schematic boxes) |
| `code-bg` / `code-text` | fixed | fixed | Code blocks and the film's letterbox, dark in both themes |

`.after-dark` redefines the same tokens for the sections that are night in both themes (Aurasia on `/`, side projects on `/work`, the footer and the whole `/contact` page with `.after-dark-deep`). Put it on the section with `bg-background` and use the normal utilities inside. The header takes the same tokens while it is over one of them (`header[data-night]`).

### Dark mode

System preference by default (`@media (prefers-color-scheme: dark)`, gated `:not([data-theme="light"])`), manual override via the nav's `<ThemeToggle />` sets `html[data-theme="light"|"dark"]` and wins in both directions — the same token redefinitions live under `:root[data-theme="dark"]`. `color-scheme` follows the theme so native controls and scrollbars match. **Never add a raw hex color to a page or component** — add/adjust a `--color-*-rgb` token instead, or the color won't flip with the theme.

- **No flash**: a plain inline `<script>` at the top of `<body>` (`app/layout.js`), run by the parser, applies a stored override before first paint and adds the `js` class to `<html>`. The system-default case needs no JS — the CSS media query resolves before any script runs.
- **`ThemeToggle` has no render state.** Both icons always render; `.when-light`/`.when-dark` show/hide via the same `[data-theme]`/media-query cascade as the color tokens. The click handler flips the attribute, writes `localStorage`, and adds `html.theme-switching` for 260ms so tokens crossfade instead of snapping. Don't add `useState`/`useEffect` to it — that's how you get hydration mismatches.
- **`.prose-post pre` is deliberately theme-invariant**: fixed `code-bg`/`code-text` tokens, always a dark readout like a terminal. The Trazea ticket is paper in both themes, only less lit at night.
- `viewport.themeColor` in `layout.js` is a two-entry array (light/dark media queries) for the browser chrome color — it follows system preference only, not the manual override (acceptable scope: the manual toggle is the rare path).
- `app/opengraph-image.js` and `app/icon.svg` render with fixed light-theme hex values on purpose — they're generated once at build time with no access to a viewer's theme. The scene art files are standalone documents too: day inks are the film's, night is computed from them by `night()` in `components/scenes/print.mjs` with the settings in `plates.mjs`.

### Typography (`@theme inline` in `globals.css` + `next/font` in `layout.js`)

All fonts are **self-hosted** (`app/fonts/`, OFL) and cut to what the site prints: 44 kB for the three faces of the first screen instead of 113. They are what the first paint waits for, so their size is the biggest performance lever on mobile: never load them from Google Fonts again, and re-measure Lighthouse before adding a weight, a width or an alphabet. Archivo has **one width** in headings (116, baked in, so `font-stretch` does nothing) and the condensed figures are a separate file. Regeneration steps in `app/fonts/README.md`.

| Family            | next/font var      | Tailwind family | Role                                                        |
|-------------------|--------------------|-----------------|-------------------------------------------------------------|
| Archivo Expanded (700–800) | `--font-archivo` | `font-display` | Display: every heading and the names in the stages |
| Archivo condensed (700)    | `--font-archivo-numerals` | via `.numeral` | Big figures only, digits and basic Latin |
| Instrument Sans   | `--font-instrument` | `font-sans`    | Reading text (body default)                                 |
| Spline Sans Mono (400) | `--font-spline`    | `font-mono`     | Annotations: axis labels, dates, tags, kickers, blog meta, readouts |

The `next/font` variables are named differently from Tailwind's `--font-*` theme variables on purpose — v4 generates `--font-display`/`--font-sans`/`--font-mono` itself and the names would collide.

Type scale is fluid (`clamp()`), defined as `--text-*` theme variables with `--text-*--line-height/letter-spacing/font-weight`: `display` (the home headline), `h1`, `h2`, `h3`, `lead` (first paragraph of a section, the size people actually read), `numeral`, `body`, `body-sm`, `caption`, `annotation`. The names standing in the stages are larger than any of them and are sized per place (`--name` in `.stage-<place>`, in cqw).

Mono is for data and provenance: dates, coordinates, sources, stack lists. Sentence case, never uppercase, never as a kicker above a heading, and no "·" or "→" as decoration.

### Utilities and component classes (`app/globals.css`)

Type and layout roles are `@utility` (so they take variants and can be `@apply`'d); everything with pseudo-elements or nested selectors is a class in `@layer components`. `@apply` only accepts utilities — never `@apply` a component class.

| Class                     | Kind | Purpose                                                    |
|---------------------------|------|-------------------------------------------------------------|
| `container-custom`        | utility | Max-width 720px (reading column)                            |
| `container-wide`          | utility | Max-width 1280px (page container)                           |
| `section-spacing`         | utility | Vertical rhythm of the blog pages                           |
| `heading-display/1/2/3`   | utility | Display headings (Archivo, expanded)                        |
| `numeral`                 | utility | Big condensed metric numeral (ear-tag voice)                |
| `mono-label`              | utility | Mono annotation: a date, a source, a stack                  |
| `link-primary` / `link-subtle` | utility | Green underlined link / muted link                    |
| `channel-link`            | utility | Contact channel set large in the display face             |
| `section-axis`            | component | Heading + tick axis (used via `<SectionAxis />`)            |
| `tick-strip`              | component | Standalone tick baseline (post header, menu); pass a border color class |
| `arrow-ext` / `arrow-back` | component | Wrap a link's glyph (↗ external / ← back) for a 2–3px hover nudge. Internal links carry no arrow |
| `data-mark`               | component | Signal-yellow tick before a metric/fact                     |
| `stage`, `stage-<place>`, `stage-art`, `stage-name` | component | The full-bleed places: ratio, phone crop (`--focus`), name size and position |
| `art`, `art-auto` | component | Art layers: `<picture>` by system preference; the lazy day and night images after it take over under an explicit `data-theme` |
| `live-*`                  | component | Data marks inside a scene: track, fix, halo, ring, read, screen |
| `shelf`, `shelf-*`        | component | The four things on the shelf; `shelf-value` is the figure size of 1hack |
| `crowd`                   | component | 1hack: its hundred places as people, full-bleed, in front of the name (`.stage-crowd`) |
| `way`, `way-lane`         | component | /about: one line down through every job and the degree, a stop per place, ringed while it goes on |
| `photo`                   | component | A photograph loses some light in the dark theme (`--photo-light`, set with the color tokens) |
| `three`, `three-*`        | component | The three users side by side with one line through them     |
| `readings`                | component | The five facts about RUMI under the five collars            |
| `film`, `film-*`, `hero-*` | component | Player and hero (one frame, two layers)                    |
| `ticket`, `wall-*`, `readout-row`, `schematic*` | component | Evidence figures                    |
| `settle`                  | component | A row that appears after the previous one when its figure is revealed (`--i`) |
| `after-dark`, `after-dark-deep` | base | Night tokens for a section, in both themes                 |
| `footer-mail`             | component | The address, large, at the end of every page               |
| `mobile-menu`, `mobile-menu-link`, `menu-way` | component | Mobile panel: entrance (`@starting-style`) and the line through the pages, ringed where you are |
| `skip-link`               | component | Visually hidden until focused                               |
| `prose-post`              | component | Blog post body styles (headings, lists, code, tables)       |
| `when-light` / `when-dark` | component | Show only in that theme (toggle icons)                    |

### Signature element

**The cow, and the line that leaves her collar.** The first thing on the site is the cow that wears it, looking straight at you; press play and the drawing becomes the film's first frame, in place. She isn't the user: the line is for the farmer. It goes from collar to collar to the phone in his hand, up the hill to the lighthouse, through the three people who use the products, and comes to rest in the harbour of Ares, in the footer, with nobody there. It is the only place where the layout is loud. Everything around it stays quiet: no cards, no panels, no decorative labels.

### The film and its player

- Thirty seconds, in English and in Spanish (voice, captions and the words in the picture), two cuts each: `wide` (16:9) and `tall` (4:5, for windows that stand up: phones and upright tablets). `LYING` in `Film.js` and the `min-aspect-ratio` queries of `.film-*` ask the same question: change both. Source, how to change it and how to swap the voice: `film/README.md`.
- `components/Film.js` renders no `<video>` source until play: nothing of the film is downloaded before the click. Without JS the play link opens the MP4.
- On play the still closes to the picture's edges (`--cut-x`, `--cut-y`) and she walks to where the film's first frame has her (`CUTS` in `Film.js`: left, top and width of her drawing as fractions of the picture), so the video comes in over the same drawing. If the first frame of the film changes, measure those again: the box of `cow-body.png` after `renderAt(0)`, over the width of the composition.
- The axis under the frame is the film's day: chapters are buttons, the bar is a real range input. Captions are the `.vtt`, shown under the frame instead of over the picture. Escape or the end returns to the still. Every step can be interrupted: her place is measured from the layout, never from a box that is mid-transition, and a pending return is cancelled by the next play. In full screen the picture fills the screen and the controls lie over its foot; they leave when the pointer rests (`data-awake`), the captions stay, in the picture's right corner because the film writes in the left one. From 1536×960 the picture and its axis outgrow the text column (`--wide`): the film should never get small because someone pressed play. At rest the axis stands on that column, under the headline, and it changes place while it is faded out. A click anywhere on the controls leaves the focus on play, so space always pauses.
- The transcript (`<details>`, rendered by `Film.js` so that it follows the voice and isn't in the document twice) and the VideoObject JSON-LD come from `lib/film.js`. Keep them in step with the narration (`film/audio/script.json`).
- EN / ES beside the controls changes the voice, at rest or halfway through, and turning a phone changes the cut: `load()` puts the other file on at the same second, over the frame the first one stopped at.
- Chapters, transcript, captions and the player's own lines (`film.words`) are in the language of the voice (`lib/film.js`). The page says the voices are synthetic. Keep saying it as long as they are.

### Scenes — the film's places on the page

The film's drawings are the site's illustrations, so there is one source for both (`film/art/*.mjs`, functions that return SVG strings). Four files are the site's own: `fields.mjs` (the farm from above), `office.mjs` (the shelf, the hackathon hall, the generator of people seen from behind), `coast.mjs` and `crowd.mjs`. Atmospheric planes, stipple, silhouettes, never faces.

**People are always seen from behind, and it has to be obvious**: a head is skin first, then hair that ends in a ragged line above a visible nape and grows from a crown or a parting (`film/art/heads.mjs`: eleven cuts, skin and hair combinations that keep their contrast). An oval of hair on a neck reads as a face with nothing on it.

| Place (`plates.mjs`) | Day (light theme) | Night (dark theme) | Data marks | Used on |
|---|---|---|---|---|
| `cow` + `valley` | dawn | stars | her collar's fix | home hero, 404 (collar off), OG |
| `pasture` — Abadín, Lugo, Rubia Galega cows and the farmer (`farmerOut`) | dawn | stars, lit houses | five collars + the track, which lands on his phone | home, RUMI |
| `fields` — the same farm from above: plots, walls, lane, the herd | early sun, long shadows | the light in the yard | where five of them have been today, and the fix | `/work`, RUMI (its opening) |
| `kitchen` | midday | hood light only | OCR brackets | home, Trazea |
| `service` — the cook and the filled ticket | midday | hood light only | the row the scan filled | `/work`, Trazea |
| `clinic` — window onto Ferrol | — | 23:47 (the demo's time), in both themes | — (phone light is a lamp, no UI) | home, Aurasia |
| `reception` — the diary, the morning after | morning | before closing: the clinic's own night window (`cl.outside()`), one lamp over the page | the booked line | `/work`, Aurasia |
| `bench` — the assembly bench in Abadín | morning | bench lamp | three collar LEDs | `/work`, CoWtrol |
| `farmer`, `cook`, `receptionist` | day | night | the line at hand height | home |
| `hall` — a hackathon from the back row | working lights | screens and lamps | — | `/about`, HackUDC |
| `coast` — Torre de Hércules, A Coruña | sunset | the lighthouse is lit | people come up as three tracks and leave as one | home, The Atlantic Community |
| `shelf-*` — mugs, leads, clock, phone | day | night | — | home, "Also running" |
| `crowd-wide`, `crowd-tall` | the hundred places of 1hack, 25 or 10 to a row; no ground, they stand on the page, the name behind the last row | same people, less light | — | home, 1hack |
| `ares` | — | night, in both themes | the track stops here, under the lamp | footer; `/contact`, as its opening |

How they are built (`components/scenes/`):

- **A stage has four layers**: back art, the name (real text, the section's heading), front art, live marks. The name stands *between* the two art files, which is what makes the ridge, the tin or the phone cover part of it.
- **Art is static.** Each layer is rendered at build time to `/scenes/<layer>-day.svg` and `-night.svg` by `app/scenes/[file]/route.js` and shown through a `<picture>` that picks the hour from the system preference: one download, no JS. An explicit theme override swaps in one of the two lazy images after the `<picture>` (fetched only then). They are 1–27 kB gzip each and cached across pages. The one raster is `valley`, the out-of-focus backdrop of the hero: blurring it live costs a phone more than the rest of the page, so `node components/scenes/backdrop.mjs` renders it to `public/backdrop/*.avif`, ten bits plus the codec's own grain, so the dark gradients show no steps (run it again if the valley changes).
- **`print.mjs`** makes film art cheap for a browser: the film's noise-filter stipple becomes one repeating dot pattern used as a mask, text becomes outlines (`film/art/lettering.json`, regenerate with `film/art/lettering.py` when a drawn word changes), repeated groups (trees, people) are written once and `<use>`d, and `night()` re-inks a day drawing (hue kept, light lost along a curve, listed lights kept).
- **Ids in the drawings come from `id()` in `film/art/lib.mjs`** and contain an underscore on purpose, so `night()` can never mistake one for a hex color.
- **Live layers** (`live.js`) are JSX inlined as one string by `markup()`, in the same viewBox as the art (`boxes`), and animated by page CSS.
- **Phones** get the stage taller than wide; `--focus` (0–1) is the x of the drawing that stays in the crop. **The name always stands in the place, never on a band above it**: the rooms (`kitchen`, `clinic`, `service`, `reception`) and `fields` are drawn with more wall or land on top, which phones see and wide screens crop (`preserveAspectRatio="xMidYMax slice"` in the art and the live layer, `--ratio` per breakpoint). In the clinic the phone also moves in front of the window and grows (`PORTRAIT` in `plates.mjs`, `.stage-clinic .live-screen` in the CSS: change both).
- **`<Stage first>`** is for a stage on the first screen: no reveal, art loaded eagerly. Three pages open with a picture (the cow, the farm from above, the harbour); /about opens with what he does and a small photo beside it.
- **Drawings are illustration, not evidence.** No product UI beyond the abstract shapes in the film, no real logos, no faces. Times and values drawn in a scene come from the site's own copy.
- The hour swaps instantly on toggle (the live layer and the page do crossfade).

### Evidence — showing the work without a gallery

All of it is real text, copied **verbatim** from the public product sites (aurasia.es, trazea.es) into `lib/evidence.js`, and always named with its source; a demo says `demo`. Never write a transcript or a record value that does not exist publicly.

- **`<Ticket />`**: the record Trazea fills from a label, as the paper it replaces.
- **`<WallTalk />`**: the Aurasia demo conversation, at reading size on the night, agent lines marked in signal yellow. It is in Spanish, as published, with one line in English (`gloss`) saying what happens in it. Home only: `/work` tells what the home page doesn't, it never repeats a figure from it.
- **`<Readout />`**: a published record key by key (Aurasia's own column in its public comparison, limits included). In Spanish, as published, with an English line (`gloss`).
- **`<Schematic />`**: inputs → hub → outputs for internal systems with nothing publishable (CoWtrol). Labels are HTML lists, only the lines are drawn.
- **1hack** (home): dates, places and venue of 2026 from the event's own page, confirmed by Álvaro, and so are the four sponsors; 2027 as announced on 1hack.eu. The drawing (stippled with two dot tiles, not masks: a hundred masks are too much for a phone) shows the **hundred places** the event offered, **not attendance**: no attendance figure is public. When 2027 happens, change the number (`crowd(cols)` draws a hundred) or keep the drawing and move the 2027 paragraph up. Update the copy if the site announces the location.
- No product screenshots are shipped: the public landings only have HTML mockups, and a screenshot of a mockup is not evidence. If real, publishable app captures ever exist, add them as `next/image` with a reserved `aspect-ratio`, WebP ≤ 150 kB, callouts as HTML — never text baked into the image.

## Motion — "power on and settle"

An instrument doesn't fade in decoratively: it powers on, acquires signal and settles. The film is where things move; the page around it stays still. Budget per view: one story per stage, one reveal per row, numerals counting once. Nothing infinite, nothing scroll-linked, nothing that follows the cursor, nothing that starts the film on its own.

| Motion | Where | Duration / easing |
|---|---|---|
| Her collar gets its fix, then she blinks twice (`.hero-fix`, `.hero-lids`) | Home hero, once on load | 400ms at 0.7s / 200ms × 2 at 1.5s |
| Still ↔ video in the same frame: the words leave, the still closes to the picture's edges while she walks to her place in it, then the video comes in over her. Back: the last frame fades into the still first, then she walks (`closing`, then `idle`) | Player, on play and at the end | 180ms, 420ms, 250ms; back 320ms, 420ms |
| The name rises from behind what stands in front of it | Every `<Stage>`, once on reveal | 900ms, `cubic-bezier(.2,.7,.2,1)` |
| The place's data acquires: collars one by one (260ms), the track draws (1500ms), OCR brackets close (640ms), the clinic phone lights (520ms) | Live layer of the stage | after the name, 400–700ms delay |
| Reveal: opacity 0.001 → 1, `translateY(8px)` → 0, staggered by `--i` (50ms, capped at 6) | Any `[data-reveal]` element below the fold | 320ms, `cubic-bezier(.2,.7,.2,1)` |
| Section axis ticks draw left → right (`clip-path`) | `<SectionAxis />` | 520ms |
| Numerals count up to the SSR value (`[data-count]`) | Home, the hundred places of 1hack | 600ms, ease-out, `tabular-nums` |
| Ticket, conversation and readout rows settle one by one (`.settle`); schematic lines come in, then go out (`clip-path`) | Inside a revealed figure | 260ms staggered / 640ms |
| 1hack: the hall stands up in front of the name | `.crowd` | 1000ms |
| The way so far: the line goes on to the next stop (`clip-path`) | `.way` | 640ms |
| Page transition: content crossfades and settles 4px, root (header, background) does not animate | `<ViewTransition default="vt-page">` in layout | 140ms out / 220ms in |
| Theme switch crossfade (`html.theme-switching`) | Toggle click only | 200ms |
| Micro: link underline offset, arrow nudges, icon rotate | Hover | 200ms |
| Mobile menu panel + links, and the line going down through them to the address (`@starting-style`) | Menu open | 200–240ms, line 520ms |

Hard rules:

- **Gating**: every hidden initial state lives under `html.js` **and** `@media (prefers-reduced-motion: no-preference)`. Without JS, with reduced motion, and for crawlers, everything is visible on first render. `MotionObserver` only ever *adds* attributes.
- **Above the fold nothing is hidden**: `MotionObserver` marks elements already on screen at scan time `data-revealed="instant"` (no transition). Never put `data-reveal` on the hero or the `<h1>` — the LCP element must never start at `opacity: 0`.
- **Only `transform`, `opacity`, `clip-path`, `stroke-dashoffset` and colors are animated.** No `will-change`, no `filter`, no animated `backdrop-filter`, no `transition: all`, no layout properties.
- **A `clip-path` reveal needs both ends written**: `inset(…)` to `none` is not interpolable, so without a final `inset(0)` it snaps (three of these did, unnoticed: look at a frame halfway, not at the end). And never clip a lazy image to nothing: it is not fetched until the clip opens (`.crowd` waits with `opacity` instead).
- **Reduced motion** kills all animation and smooth scroll globally (durations to 0.01ms, view transitions to `none`), and every live layer's default state is fully drawn.
- **Next 16 note**: `data-scroll-behavior="smooth"` on `<html>` keeps client navigations jumping to top instead of smooth-scrolling through the whole page.
- Adding a reveal: put `data-reveal` on the row/card and `style={{ '--i': i }}` for stagger (use `i % 3` on long lists so late rows don't wait). Nothing else is needed.
- Rejected on purpose (they age badly or break sobriety): marquees, custom cursors, magnetic buttons, spotlight cards, character-split text, parallax, blur transitions, scroll-linked `animation-timeline` as the primary mechanism.

## Accessibility & quality floor

- `:focus-visible` outline is global; skip link in layout; mobile menu has `aria-expanded`, `aria-controls`, Escape-to-close, tap-outside-to-close, full-height panel; nav links carry `aria-current="page"`.
- Interactive header controls are 44×44px hit areas (glyphs stay 18–20px).
- The mobile menu panel is `absolute` inside the fixed header on purpose: the header's `backdrop-filter` makes it the containing block for `fixed` descendants, so `fixed; bottom: 0` would collapse to the header height.
- `prefers-reduced-motion: reduce` kills all animation and smooth scroll globally; the live layers' default (no-animation) state is fully drawn. The film still plays when asked to: it is a video the visitor starts.
- Player: native `<button>`s and one `<input type="range">` with `aria-valuetext`, captions on by default, full transcript on the page.
- Fluid type — verify at 375px before shipping layout changes.
- `next/image` for raster images. Scene art uses plain `<picture>`/`<img>` (static SVG, art-directed by color scheme) with empty `alt` inside an `aria-hidden` wrapper; the names in the stages are real headings.
- Content rules: only publish verified numbers. No Trazea pilot figures. Aurasia is framed as a product being tested with dental clinics ("being tested with dental clinics"), never as a success story; its tags are limited to what its public site states. Evidence is verbatim from public sources (see Evidence). Tone: facts and numbers over adjectives.
- Location is Ares (`43.43° N · 8.24° W`), not A Coruña city.

## Verification checklist

Run before shipping anything visual (Playwright with the preinstalled Chromium is enough):

1. `npm run build` and `npm run lint` clean.
2. Screenshots of `/`, `/work`, `/about`, `/contact`, `/blog` and the 404 at 1440 and 375, in light and dark — both by system preference and by the toggle (explicit `data-theme`, which uses the forced art) — plus reduced motion and no-JS, mobile menu open — after scrolling through each page so reveals fire. Check the scene crops at 768 and 1920 too. Compare with `audit-antes/` / `audit-despues/`.
3. Lighthouse (mobile + desktop) on `/` from `npm start`: Performance ≥ 96 / 100 (median of five), Accessibility 100, Best Practices 100, SEO 100. **Measure over HTTP/2 with Brotli**, which is what the host serves: `next start` speaks HTTP/1.1 and does not compress route-handler or `public/` responses, and the simulator then punishes the number of requests (the same build reads 93 instead of 97). A twenty-line Node `http2` proxy with a self-signed certificate and `--ignore-certificate-errors` is enough; use the same one for before and after. Home HTML budget: ≤ 15.5 kB at Brotli 5 (every tag of a Server Component is in the document twice, as HTML and as RSC payload).
4. No horizontal scroll at 375px; mobile menu opens, closes on Escape and on tapping the panel.
5. `/sitemap.xml`, `/robots.txt`, `/rss.xml`, `/opengraph-image` → 200; `/services` → 308.
6. Reduced-motion and no-JS contexts: every `[data-reveal]` element computes `opacity: 1` without scrolling.
7. Mobile Lighthouse varies ±2 between runs on the same build — run it three times and compare medians, never a single pass.

Rejected performance ideas, so nobody retries them: `next/script` with `beforeInteractive` for the theme script (it only queues the code until Next's runtime loads, so a stored theme flashes); `content-visibility: auto` on the stages (they come out blank in full-page captures and print); `getImageProps` on the home page (the image component ships anyway); `experimental.inlineCss` (inlines the unminified stylesheet into the HTML *and* the RSC payload: 12 kB → 210 kB documents); `font-display: optional` for Archivo (first-visit headings in Arial on slow networks is a worse trade than ~300 ms of LCP).

## Common Pitfalls

- **Do not add `'use client'`** to page files.
- **Do not inline a full scene in the root `not-found.js`** (or in any shared layout): it is serialized into every page's RSC payload. Use `<Art>` (static files) there.
- **Scene art doesn't see page CSS.** It's a separate SVG document: change its inks in `film/art/` (day) or `plates.mjs` (night), not in `globals.css`; anything that must animate or follow the toggle live goes in the live layer.
- **Do not import `<Navigation />` or add `<main>`/`<Footer />` in pages** — layout owns them (double-nav bug otherwise).
- **Do not create new CSS files.** All styles live in `app/globals.css` or as Tailwind utilities.
- **Do not add new dependencies** without explicit approval. The dependency footprint is intentionally minimal.
- **Do not add TypeScript.** The project uses plain JavaScript.
- **Do not use semicolons.** Match the existing code style.
- **Do not use `signal` yellow outside data marks** — if it shows up on buttons or backgrounds, the system is broken.
- **Do not hardcode a hex color** in a page/component for anything meant to adapt to the theme — add a `--color-*-rgb` token in `globals.css` instead.
- **Tailwind v4 syntax**: important is a suffix (`text-primary!`, not `!text-primary`); `@apply` only takes utilities (type roles are `@utility` for this reason); `hover:` only applies on devices that hover; the default border color is `currentColor`, so `.tick-strip` callers pass a border color.
- **Tailwind sources are explicit** (`@source "../app"`, `@source "../components"`) so `.agents/` skill data and audits are never scanned for class names. Add a new source directory there if components move.
- **The global `p` rule** sets `text-body text-secondary` — add `text-primary` explicitly where body text should be ink.
- **`/services` is gone** — a permanent redirect to `/` lives in `next.config.js`. Do not recreate the page or client-acquisition CTAs ("Have a project in mind?", "Let's talk", consulting language).
- **Full-page screenshots look empty below the fold** unless you scroll first — reveals are IntersectionObserver-driven. This is expected; the audit script scrolls through before capturing.
- **`next dev` caches the scene files.** After changing `film/art/` or `components/scenes/*.mjs`, restart the dev server.
- **`next/og` needs numeric `width`/`height`** on images (`width={1200}`); as strings the SVG render fails and the route returns 500.
- **Always verify** the build passes (`npm run build`) after structural changes to pages, layouts, or `content/`.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
