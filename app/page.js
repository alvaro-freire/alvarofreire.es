import Link from 'next/link'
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

// What each of the five collars has to say, one under each (HERD in scenes/plates.mjs)
const readings = [
  { key: 'Users', fact: 'Thousands of farmers' },
  { key: 'Made in', fact: 'Abadín, Lugo' },
  { key: 'Team', fact: 'More than ten engineers, hardware and software' },
  { key: 'Releases', fact: 'Several times a day. In 2022, once a week' },
  { key: 'Database', fact: 'Replaced twice, without stopping the service' },
]

// One thing on the shelf per project (film/art/office.mjs)
const running = [
  {
    art: 'mugs',
    label: 'One Claude Code setup for the team',
    body: 'Context files, skills, hooks and subagents, kept in Innogando’s repositories. The engineers use it every day.',
  },
  {
    art: 'clock',
    label: 'Questions to the data, from Slack',
    body: 'Anyone at Innogando can ask in plain language and gets an answer in minutes, with the query it ran. It used to take hours.',
  },
  {
    art: 'phone',
    label: 'Support after hours, on WhatsApp',
    body: 'An agent answers Innogando’s customers when the office is closed. When it isn’t sure, it hands over to a person.',
  },
  {
    art: 'leads',
    label: 'Inquiries at an insurance brokerage',
    body: 'A chatbot sorts them as they come in, and every night another process qualifies the new ones. More than 1,000 inquiries so far.',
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
      {/* She wears the collar. Press play and she starts the film. */}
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
          <p className="hero-role">
            At {profile.company.name}, GPS collars for cattle. On my own time, {trazea.name} and {aurasia.name}.
          </p>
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

      {/* Dawn: the farm */}
      <section id="innogando" className="scroll-mt-16">
        <Stage place="pasture" box={boxes.pasture} live={live.pasture}>
          <h2>RUMI</h2>
        </Stage>
        <dl className="readings">
          {readings.map((m, i) => (
            <div key={m.key} data-reveal style={{ '--i': i + 1 }}>
              <dt className="font-mono text-caption text-primary">{m.key}</dt>
              <dd className="text-caption text-secondary">{m.fact}</dd>
            </div>
          ))}
        </dl>
        <div className="container-wide pt-12 pb-16 md:pt-16 md:pb-24 grid gap-x-8 gap-y-6 md:grid-cols-12">
          <p className="text-lead text-primary md:col-span-6">
            A GPS collar for cattle, made by{' '}
            <a href={profile.company.url} target="_blank" rel="noopener noreferrer" className="link-primary">
              {profile.company.name}
            </a>
            . The cow wears it, and the farmer sees on a phone where she is.
          </p>
          <p className="text-body md:col-span-5 md:col-start-8">
            I work on the software: what it runs on, and the tools Innogando uses
            around it.{' '}
            <Link href="/work#rumi" className="link-primary">More about RUMI</Link>
          </p>
        </div>
      </section>

      {/* What runs there */}
      <section id="in-production" className="pb-20 md:pb-28 scroll-mt-24">
        <div className="container-wide">
          <SectionAxis label="Also running" />
          <div className="shelf">
            {running.map((item, i) => (
              <article key={item.label} data-reveal style={{ '--i': i }}>
                <Art className="shelf-art" name={`shelf-${item.art}`} />
                <div className="shelf-text">
                  <h3 className="heading-3">{item.label}</h3>
                  <p className="text-body-sm mt-2">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="text-lead text-primary mt-16 md:mt-20 max-w-[44ch]" data-reveal>
            And CoWtrol, since 2022: the platform Innogando runs its stock, orders,
            assembly and support on. It replaced five or more separate tools.{' '}
            <Link href="/work#cowtrol" className="link-primary">More about CoWtrol</Link>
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
              A cook takes a photo of the supplier’s label, and the food safety
              record (APPCC) fills itself.
            </p>
            <p className="text-body mt-6 max-w-[58ch]">
              I work on the backend, the iOS and Android apps, the reading of the
              labels, the site and the billing.
            </p>
            <div className="mt-8">
              <Facts
                items={[
                  'Favorable technical report from the Food Safety Service of the Xunta de Galicia',
                  'In both app stores, with a pilot running in real venues',
                ]}
              />
            </div>
            <p className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
              <Out href={trazea.url}>trazea.es</Out>
              <Link href="/work#trazea" className="link-primary text-body">How Trazea is built</Link>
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
            An association in A Coruña that organizes tech events.
          </p>
          <div className="md:col-span-5 md:col-start-8">
            <p className="text-body">
              I’m a member. We put people who study, work and do research here in the
              same room, with something to make together. One of the events is 1hack.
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
              A weekend to build a product with AI, for people who write code and for
              people who design, sell or run a business.
            </p>
            <p className="mt-6"><Out href={community.event.url}>1hack.eu</Out></p>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <h4>
              <span className="shelf-value"><span data-count="100">100</span> places</span>
              <span className="heading-3 block mt-3">13 and 14 November 2026</span>
            </h4>
            <p className="text-body mt-2">
              At the Facultade de Informática in A Coruña, with two free software
              associations, GPUL and AGASOL. One challenge came from Reforesta, an NGO
              that plants trees: help it find funding calls in time.
            </p>
            <p className="text-body mt-4">
              Innogando, Barkibu, The Agile Monkeys and RevenueCat sponsored it.
            </p>
            <p className="text-body mt-4">
              The next one is planned for 5 to 7 November 2027.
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
              ready for the team to confirm. It’s {aurasia.status}.
            </p>
            <div className="mt-8">
              <Facts items={['Only for clinics in A Coruña and Ferrol', 'Introduces itself as an AI, and a person can take over in one tap', 'Data stays in the EU, messages are deleted after 30 days']} />
            </div>
            <p className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
              <Out href={aurasia.url}>aurasia.es</Out>
              <Link href="/work#aurasia" className="link-primary text-body">How Aurasia works</Link>
            </p>
          </div>
          <WallTalk {...aurasiaDemo} className="md:col-span-6 md:col-start-7" />
        </div>
      </section>

      {/* Who it is for */}
      <section id="people" className="pt-20 md:pt-32 pb-20 md:pb-32 scroll-mt-16">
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
