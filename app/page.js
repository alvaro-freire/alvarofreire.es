import Link from 'next/link'
import Image from 'next/image'
import Film from '@/components/Film'
import Art from '@/components/scenes/Art'
import Stage from '@/components/scenes/Stage'
import { boxes } from '@/components/scenes/plates.mjs'
import * as live from '@/components/scenes/live'
import { markup } from '@/components/scenes/markup'
import SectionAxis from '@/components/SectionAxis'
import Ticket from '@/components/Ticket'
import WallTalk from '@/components/WallTalk'
import { getAllPosts, formatDate } from '@/lib/posts'
import { film } from '@/lib/film'
import { profile } from '@/lib/profile'
import { aurasiaDemo, trazeaScan } from '@/lib/evidence'

const [aurasia, trazea] = profile.ventures
const { community } = profile

// Five milestones, one under each cow's collar (HERD in scenes/plates.mjs)
const milestones = [
  { year: '2022', fact: 'Joined Innogando, 10 people in total' },
  { year: '2025', fact: 'From SSH deploys to Kubernetes' },
  { year: '2026', fact: 'Head of Software' },
  { year: '2026', fact: 'Trazea in both app stores' },
  { year: 'Now', fact: profile.nowMilestone },
]

// One thing on the shelf per project (film/art/office.mjs)
const production = [
  {
    art: 'mugs',
    label: 'Team tooling',
    body: 'The Claude Code setup we share at Innogando: context files, skills, hooks, subagents.',
    result: '9',
    count: 9,
    detail: 'engineers using it daily',
  },
  {
    art: 'leads',
    label: 'n8n ops',
    body: 'Lead-classifying chatbot for an insurance brokerage (Chatwoot + n8n), plus a nightly qualification job.',
    result: '1,000',
    suffix: '+',
    count: 1000,
    detail: 'qualified leads',
  },
  {
    art: 'clock',
    label: 'Slack agent',
    body: 'Innogando’s databases, asked in plain language from Slack.',
    result: 'minutes',
    detail: 'to answer a question that took hours',
  },
  {
    art: 'phone',
    label: 'WhatsApp agent',
    body: 'Innogando’s customer support after hours. Hands over to a person when it isn’t sure.',
    result: 'live',
    detail: 'with real customers',
  },
]

// Who the sentence is about: each from behind, with the thing at hand
const users = [
  { art: 'farmer', name: 'RUMI', href: '#innogando' },
  { art: 'cook', name: trazea.name, href: '#trazea' },
  { art: 'receptionist', name: aurasia.name, href: '#aurasia' },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: film.title,
  description: film.description,
  thumbnailUrl: 'https://alvarofreire.es/film/wide.webp',
  contentUrl: 'https://alvarofreire.es/film/wide.mp4',
  uploadDate: film.published,
  duration: `PT${film.seconds}S`,
  inLanguage: 'en',
}

function Facts({ items }) {
  return (
    <ul className="space-y-3">
      {items.map((f) => (
        <li key={f} className="data-mark text-body-sm text-primary">{f}</li>
      ))}
    </ul>
  )
}

function Out({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link-primary text-body">
      {children} <span className="arrow-ext">↗</span>
    </a>
  )
}

export default function Home() {
  const posts = getAllPosts().slice(0, 3)

  return (
    <>
      {/* One of my users, looking at you. Press play and she starts the film. */}
      <Film>
        <Art className="hero-sky" name="valley" eager />
        <div className="hero-words">
          <h1 className="heading-display">
            {profile.headlineLines.map((line, i) => (
              <span key={line} className="md:block">
                {line}
                {i < profile.headlineLines.length - 1 ? ' ' : ''}
              </span>
            ))}
          </h1>
          <p className="hero-role">{profile.role} at {profile.company.name}, GPS collars for cattle.</p>
          <a href="/film/wide.mp4" data-film-play className="hero-play">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z" /></svg>
            <span className="leading-tight">
              <span className="font-display font-bold text-h3 md:block">Play the film</span>
              <span className="font-mono text-annotation max-md:ml-3">30 s<span className="max-md:hidden">econds</span><span className="max-[374px]:hidden">, with sound</span></span>
            </span>
          </a>
        </div>
        <div className="hero-ground" aria-hidden="true">
          <div className="hero-cow">
            <Art name="cow" eager />
            <svg viewBox="0 0 1200 1300" className="art">
              <g className="hero-lids">
                <path d="M428 270C450 244 504 246 524 278C530 312 498 336 468 334C440 330 424 304 428 270Z" />
                <path d="M772 270C750 244 696 246 676 278C670 312 702 336 732 334C760 330 776 304 772 270Z" />
                <path d="M430 306C450 332 496 334 522 304M770 306C750 332 704 334 678 304" className="hero-lash" />
              </g>
              <g className="hero-fix">
                <circle cx="600" cy="884" r="62" className="live-halo" />
                <circle cx="600" cy="884" r="20" className="live-dot" />
              </g>
            </svg>
          </div>
        </div>
      </Film>

      <div className="container-wide pb-14 md:pb-20">
        <details className="transcript border-t border-border pt-3">
          <summary className="mono-label cursor-pointer w-fit hover:text-primary py-1">Read the film instead</summary>
          <ol className="mt-6 grid gap-x-8 gap-y-6 md:grid-cols-3">
            {film.transcript.map(([seen, said]) => (
              <li key={said}>
                <p className="text-body-sm">{seen}</p>
                <p className="text-body text-primary mt-1">“{said}”</p>
              </li>
            ))}
          </ol>
        </details>
      </div>

      {/* Dawn: the farm */}
      <section id="innogando" className="scroll-mt-16">
        <Stage place="pasture" box={boxes.pasture} live={live.pasture}>
          <h2>RUMI</h2>
        </Stage>
        <dl className="milestones">
          {milestones.map((m, i) => (
            <div key={m.fact} data-reveal style={{ '--i': i + 1 }}>
              <dt className="font-mono text-caption text-primary">{m.year}</dt>
              <dd className="text-caption text-secondary">{m.fact}</dd>
            </div>
          ))}
        </dl>
        <div className="container-wide pt-12 pb-16 md:pt-16 md:pb-24 grid gap-x-8 gap-y-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="text-lead text-primary">
              RUMI is a GPS collar for cattle, used by thousands of farmers and made
              by Innogando in Abadín, Lugo. Nine of us build the software, and I run
              that team.
            </p>
            <p className="text-body mt-6 max-w-[58ch]">
              When I joined we deployed once a week. Now it’s several times a day, and
              the database has been replaced twice without stopping the service.{' '}
              <Link href="/work#rumi" className="link-primary">How we got there</Link>
            </p>
          </div>
          <div className="md:col-span-5 lg:col-span-4 lg:col-start-9 flex gap-5 items-start">
            <Image src="/alvaro.jpg" alt="Álvaro Freire" width={112} height={112} className="photo shrink-0" />
            <div>
              <p className="heading-3">{profile.name}</p>
              <p className="text-body-sm mt-1">
                {profile.role} at{' '}
                <a href={profile.company.url} target="_blank" rel="noopener noreferrer" className="link-primary">
                  {profile.company.name}
                </a>
                . On my own time, Trazea and Aurasia. I live in {profile.location.town},
                on the Galician coast.{' '}
                <Link href="/about" className="link-primary">More about me</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What runs there */}
      <section id="in-production" className="pb-20 md:pb-28 scroll-mt-24">
        <div className="container-wide">
          <SectionAxis label="Built and running" />
          <div className="shelf">
            {production.map((item, i) => (
              <article key={item.label} data-reveal style={{ '--i': i }}>
                <Art className="shelf-art" name={`shelf-${item.art}`} />
                <div className="shelf-text">
                  <p>
                    <span className="shelf-value">
                      {item.count ? <span data-count={item.count}>{item.result}</span> : item.result}
                      {item.suffix}
                    </span>
                    <span className="block text-body-sm text-primary mt-2">{item.detail}</span>
                  </p>
                  <h3 className="heading-3 mt-5">{item.label}</h3>
                  <p className="text-body-sm mt-1">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="text-lead text-primary mt-16 md:mt-20 max-w-[44ch]" data-reveal>
            The longest-running one is CoWtrol, since 2022: Innogando’s internal
            platform for stock, orders, assembly and support. It replaced five or
            more disconnected tools. <Link href="/work#cowtrol" className="link-primary">How it was built</Link>
          </p>
        </div>
      </section>

      {/* Midday: a kitchen */}
      <section id="trazea" className="scroll-mt-16">
        <Stage place="kitchen" box={boxes.kitchen} live={live.kitchen}>
          <h2>{trazea.name}</h2>
        </Stage>
        <div className="container-wide pb-20 md:pb-28 grid gap-x-8 gap-y-12 md:grid-cols-12">
          <div className="md:col-span-7 pt-10 md:pt-14">
            <p className="text-lead text-primary">
              A cook photographs the supplier’s label and the food safety record
              (APPCC) fills itself.
            </p>
            <p className="text-body mt-6 max-w-[58ch]">
              I co-founded it in {trazea.since}: backend, iOS and Android apps, site and
              billing.
            </p>
            <div className="mt-8">
              <Facts
                items={[
                  'OCR measured against real label photos',
                  'Favorable technical report from the Food Safety Service of the Xunta de Galicia',
                  'Pilot running in real venues',
                ]}
              />
            </div>
            <p className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
              <Out href={trazea.url}>trazea.es</Out>
              <Link href="/work#trazea" className="link-primary text-body">The case study</Link>
            </p>
          </div>
          <Ticket title="Registro" {...trazeaScan} className="md:col-span-5 lg:col-span-4 lg:col-start-9 md:-mt-[7vw] relative" />
        </div>
      </section>

      {/* Sunset: A Coruña, from the hill of the lighthouse */}
      <section id="community" className="scroll-mt-16">
        <Stage place="coast" box={boxes.coast} live={live.coast}>
          <h2>
            {community.nameLines[0]} <br className="md:hidden" />
            {community.nameLines[1]} <br />
            {community.nameLines[2]}
          </h2>
        </Stage>
        <div className="container-wide pt-10 md:pt-16 grid gap-x-8 gap-y-6 md:grid-cols-12">
          <p className="text-lead text-primary md:col-span-6">
            An association in A Coruña that connects talent, companies and research.
            I’m one of its founding members.
          </p>
          <div className="md:col-span-5 md:col-start-8">
            <p className="text-body">
              What we do is organize events: we put those people in the same room and
              give them something to make together. The team has more than 20 years of
              communities and events behind it. What I bring is three editions of
              HackUDC, the student hackathon I’ve organized with GPUL.
            </p>
            <p className="mt-6"><Out href={community.url}>atlantic.community</Out></p>
          </div>
        </div>

        {/* Its hundred places, and the name behind the last row */}
        <div className="stage stage-crowd mt-16 md:mt-24" data-reveal>
          <div className="stage-art">
            <div className="stage-name" translate="no"><h3>{community.event.name}</h3></div>
            <Art className="crowd max-md:hidden" name="crowd-wide" />
            <Art className="crowd md:hidden" name="crowd-tall" />
          </div>
        </div>
        <div className="container-wide pt-10 pb-20 md:pt-16 md:pb-28 grid gap-x-8 gap-y-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="text-lead text-primary">
              A weekend to build a product with AI. We organized it in November 2026,
              for people who write code and also for people who design, sell or run a
              business.
            </p>
            <p className="mt-6"><Out href={community.event.url}>1hack.eu</Out></p>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <h4>
              <span className="shelf-value"><span data-count="100">100</span> places</span>
              <span className="heading-3 block mt-3">13 and 14 November 2026</span>
            </h4>
            <p className="text-body mt-2">
              At the Facultade de Informática in A Coruña, with GPUL and AGASOL,
              Galicia’s association of free software companies. One challenge came from
              Reforesta, an NGO that plants trees: help it find funding calls in time.
            </p>
            <p className="text-body mt-4">
              The next one is 5 to 7 November 2027: 48 hours, planned for more than
              1,000 people. The place isn’t announced yet.
            </p>
          </div>
        </div>
      </section>

      {/* 23:47, a clinic: night in both themes */}
      <section id="aurasia" className="after-dark bg-background scroll-mt-16">
        <Stage place="clinic" box={boxes.clinic} hour="night" live={live.clinic}>
          <h2>{aurasia.name}</h2>
        </Stage>
        <div className="container-wide pt-10 pb-20 md:pt-16 md:pb-28 grid gap-x-8 gap-y-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-lead text-primary">
              It answers a dental clinic’s WhatsApp when nobody there can, at 21:30
              or on a Saturday.
            </p>
            <p className="text-body mt-6">
              It offers the slots that are really free and leaves the appointment
              ready. I’m building it now, and it’s {aurasia.status}.
            </p>
            <div className="mt-8">
              <Facts items={['Only for clinics in A Coruña and Ferrol', 'Public comparison against 7 competitors', 'EU-only data, messages deleted after 30 days']} />
            </div>
            <p className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
              <Out href={aurasia.url}>aurasia.es</Out>
              <Link href="/work#aurasia" className="link-primary text-body">The case study</Link>
            </p>
          </div>
          <WallTalk {...aurasiaDemo} className="md:col-span-6 md:col-start-7" />
        </div>
      </section>

      {/* A Tuesday */}
      <section id="tuesday" className="pt-20 md:pt-32 pb-20 md:pb-32 scroll-mt-16">
        <div className="container-wide">
          <h2 className="heading-1 max-sm:text-[2.125rem]! lg:text-[min(4.2vw,3.875rem)]!">
            <span className="block text-balance">{profile.why[0]}</span>{' '}
            <span className="block">{profile.why[1]}</span>
          </h2>
          <div className="three mt-12 md:mt-20" data-reveal>
            {users.map((u) => (
              <figure key={u.art}>
                <Art className="three-plate" name={u.art} />
                <figcaption>
                  <a href={u.href} className="heading-3 hover:text-accent transition-colors">{u.name}</a>
                </figcaption>
              </figure>
            ))}
            <svg viewBox="0 0 1000 388" className="three-thread max-md:hidden" aria-hidden="true" dangerouslySetInnerHTML={{ __html: markup(live.three) }} />
            <svg viewBox="0 0 1000 2430" className="three-thread md:hidden" aria-hidden="true" dangerouslySetInnerHTML={{ __html: markup(live.threeTall) }} />
          </div>
        </div>
      </section>

      {/* Writing: only once there is a published post */}
      {posts.length > 0 && (
        <section id="writing" className="pt-20 md:pt-28 scroll-mt-24">
          <div className="container-wide">
            <SectionAxis label="Writing" />
            {posts.map((post, i) => (
              <article key={post.slug} className={`py-5 max-w-content ${i > 0 ? 'border-t border-border' : ''}`} data-reveal style={{ '--i': i }}>
                <h3 className="heading-3">
                  <Link href={`/blog/${post.slug}`} className="hover:text-accent transition-colors">{post.title}</Link>
                </h3>
                <p className="mono-label mt-2">{formatDate(post.date)}, {post.readingMinutes} min</p>
              </article>
            ))}
            <Link href="/blog" className="link-primary inline-block mt-8 text-body-sm">All posts</Link>
          </div>
        </section>
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  )
}
