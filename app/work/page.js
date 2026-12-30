import SectionAxis from '@/components/SectionAxis'
import Readout from '@/components/Readout'
import Schematic from '@/components/Schematic'
import Stage from '@/components/scenes/Stage'
import { boxes } from '@/components/scenes/plates.mjs'
import * as live from '@/components/scenes/live'
import { profile } from '@/lib/profile'
import { aurasiaComparison } from '@/lib/evidence'

export const metadata = {
  title: 'Work',
  description:
    'What I’ve built: the platform behind RUMI, CoWtrol, Trazea and Aurasia, plus the agents and the automation around them.',
}

const [aurasia, trazea] = profile.ventures

function Marks({ title, items }) {
  return (
    <div>
      <h3 className="heading-3">{title}</h3>
      <ul className="space-y-2.5 mt-3">
        {items.map((m) => (
          <li key={m} className="data-mark text-body-sm text-primary">{m}</li>
        ))}
      </ul>
    </div>
  )
}

/**
 * One case study: a stage with the name in it, then what was there before
 * and what got built. `aside` is the other column (evidence, what can be
 * said about it today); `below` spans both. The home page shows the same
 * products in use; here the places are seen after the work is done.
 */
function CaseStudy({ id, name, place, meta, context, built, tech, link, aside, below }) {
  return (
    <section id={id} className="scroll-mt-16">
      <Stage place={place} box={boxes[place]} live={live[place]}>
        <h2>{name}</h2>
      </Stage>
      <div className="container-wide pt-10 pb-20 md:pt-14 md:pb-32 grid gap-x-8 gap-y-12 md:grid-cols-12">
        <div className="md:col-span-6 space-y-9">
          <div>
            <p className="mono-label">{meta}</p>
            <p className="text-lead text-primary mt-3">{context}</p>
          </div>
          <div>
            <h3 className="heading-3">What I built</h3>
            <p className="text-body mt-2">{built}</p>
          </div>
          <p className="mono-label">{tech.join(', ')}</p>
          {link && (
            <a href={link.href} target="_blank" rel="noopener noreferrer" className="link-primary inline-block text-body">
              {link.label} <span className="arrow-ext">↗</span>
            </a>
          )}
        </div>
        <div className="md:col-span-5 md:col-start-8 space-y-12">{aside}</div>
        {below && <div className="md:col-span-12 md:pt-8">{below}</div>}
      </div>
    </section>
  )
}

const agents = [
  {
    label: 'Slack agent',
    body: 'An agent that answers natural-language questions over Innogando’s internal databases, in Slack, built with Hermes. Questions that meant asking an engineer and waiting hours are answered in minutes, with the query visible for auditing.',
  },
  {
    label: 'WhatsApp agent',
    body: 'A support agent for Innogando’s customers outside business hours, answering from a knowledge base built out of real tickets and escalating to a human when it is not confident. Live with real customers.',
  },
  {
    label: 'Team tooling',
    body: 'A shared Claude Code setup used daily by Innogando’s nine engineers: shared context files (CLAUDE.md, AGENTS.md), skills, hooks, slash commands and subagents, tuned to the team’s repos and conventions.',
  },
  {
    label: 'n8n automation',
    body: 'A lead-classification chatbot (Chatwoot + n8n) for an insurance brokerage, plus a nightly qualification pipeline running unattended. More than 1,000 qualified leads so far.',
  },
]

export default function Work() {
  return (
    <>
      <section className="pt-16 md:pt-24 pb-14 md:pb-20">
        <div className="container-wide grid gap-x-8 gap-y-6 md:grid-cols-12 md:items-end">
          <h1 className="heading-1 md:col-span-6">Work</h1>
          <p className="text-lead md:col-span-6 text-primary max-w-[40ch]">
            What was there before, what I built, and what changed. Numbers where
            the numbers are real, status where they aren’t yet.
          </p>
        </div>
      </section>

      <section id="rumi" className="pb-20 md:pb-32 scroll-mt-24">
        <div className="container-wide">
          <SectionAxis label="RUMI" />
          <div className="grid md:grid-cols-12 gap-x-8 gap-y-10">
            <div className="md:col-span-7">
              <p className="mono-label">Innogando, 2022 to present</p>
              <p className="text-lead text-primary mt-3">
                GPS collars used by thousands of farmers to monitor their cattle. I joined
                as an engineer when the whole company was ten people, and since 2026 I
                run the software team: nine people across product, data and
                infrastructure.
              </p>
              <p className="text-body mt-6 max-w-[62ch]">
                My part has been what the product stands on. A database migration in
                phases (InfluxDB to MongoDB to PostgreSQL) with zero downtime, CI/CD on
                GitHub Actions across every repo, and the move from SSH deploys to
                Kubernetes on GKE, with GitOps via ArgoCD and monitoring with Grafana and
                Prometheus.
              </p>
            </div>
            <p className="md:col-span-4 md:col-start-9" data-reveal>
              <span className="numeral block">
                <s className="block text-[0.42em] leading-none text-secondary decoration-[0.06em] mb-[0.12em]">weekly</s>
                daily
              </span>
              <span className="mono-label block mt-6 text-primary!">deploys: from once a week to<br />several times a day</span>
            </p>
          </div>
        </div>
      </section>

      {/* Morning at the bench */}
      <CaseStudy
        id="cowtrol"
        name="CoWtrol"
        place="bench"
        meta="Innogando, 2022 to present"
        context="Behind RUMI there are collars to assemble, orders to ship and farmers to answer. All of it ran on five or more disconnected tools: spreadsheets for stock, a CRM nobody updated, chat threads for support."
        built="An internal platform that covers the whole operation (stock, orders, assembly, support and account management), integrated with RUMI, Holded CRM, WhatsApp Business and Telegram. Real-time stock valuation, low-stock alerts, and order-delay detection."
        aside={<Marks title="What changed" items={[
          'Replaced 5+ disconnected tools with one system',
          'Sales stopped doing manual data entry: the CRM syncs automatically',
          'Automated inventory tracking ended manual stock counts',
        ]} />}
        tech={['Flutter', 'FastAPI', 'PostgreSQL', 'WhatsApp Business API', 'Telegram Bot API', 'Holded CRM']}
        below={
          <Schematic
            inputs={['RUMI collars', 'Holded CRM', 'WhatsApp Business', 'Telegram']}
            hub="CoWtrol"
            outputs={['Stock and valuation', 'Orders and delays', 'Assembly', 'Support, accounts']}
          />
        }
      />

      <section id="agents" className="pb-20 md:pb-28 scroll-mt-24">
        <div className="container-wide">
          <SectionAxis label="Agents and automation" />
          <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
            {agents.map((item, i) => (
              <article key={item.label} data-reveal style={{ '--i': i % 2 }}>
                <h3 className="heading-3">{item.label}</h3>
                <p className="text-body mt-2 max-w-[48ch]">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* The end of service: the record is already on the rail */}
      <CaseStudy
        id="trazea"
        name={trazea.name}
        place="service"
        meta={`${trazea.role}, ${trazea.since} to present`}
        link={{ href: trazea.url, label: 'trazea.es' }}
        context="Spanish food safety regulation (APPCC) requires restaurants, bars and bakeries to keep traceability records. Most small businesses still do it on paper: slow, error-prone, and painful when an inspector asks for it."
        built="The whole product, with AI tooling in the loop at every step: a FastAPI + PostgreSQL backend, Expo/React Native apps for iOS and Android, authentication, an OCR pipeline that reads expiry dates and supplier lot numbers from label photos, an Astro marketing site, and billing."
        tech={['Expo', 'React Native', 'FastAPI', 'PostgreSQL', 'OCR', 'Astro', 'Docker']}
        aside={
          <>
            <div>
              <h3 className="heading-3">How the reading is measured</h3>
              <p className="text-body mt-2">
                Before trusting the OCR with a food safety record I built a benchmark
                for it. It’s scored against photographs taken in real kitchens, with
                glare, angles and curved labels, not against clean scans.
              </p>
            </div>
            <Marks
              title="Where it stands"
              items={[
                'Published in both app stores',
                'Favorable technical report from the Food Safety Service of the Xunta de Galicia',
                'Pilot running in real venues, no revenue yet',
              ]}
            />
          </>
        }
      />

      {/* The morning after: the slot the agent offered at 23:47 is in the diary */}
      <CaseStudy
        id="aurasia"
        name={aurasia.name}
        place="reception"
        meta={`${aurasia.verb} since ${aurasia.since}, ${aurasia.status}`}
        link={{ href: aurasia.url, label: 'aurasia.es' }}
        context="Dental clinics lose the patients who write at 21:30 or on a Saturday: nobody answers until the clinic opens, and by then many have booked elsewhere."
        built="An AI receptionist on WhatsApp for dental clinics in A Coruña and Ferrol. It answers outside business hours and when the phone is busy, proposes real slots from the clinic’s calendar, prepares the appointment request and hands it to the staff, who confirm it the next morning in the same chat. It introduces itself as an AI, escalates to a person with one tap, keeps every message on EU-only infrastructure and deletes texts after 30 days. The site publishes a sourced comparison against seven competitors, including what Aurasia does not do yet."
        tech={['WhatsApp Business API', 'LLM agent', 'Google Calendar', 'GDPR']}
        aside={
          <>
            <Readout {...aurasiaComparison} />
            <Marks
              title="Where it stands"
              items={[
                `${aurasia.status[0].toUpperCase()}${aurasia.status.slice(1)}`,
                'Processor contract signed before any pilot',
                'Limits published too: no audio messages, no appointment reminders yet',
              ]}
            />
          </>
        }
      />

      <section id="side" className="after-dark bg-background pt-16 md:pt-24 pb-24 md:pb-36 scroll-mt-16">
        <div className="container-wide">
          <SectionAxis label="After hours: side projects" />
          <div className="grid md:grid-cols-2 gap-8">
            <article data-reveal>
              <h3 className="heading-3">DevUtil Toolkit</h3>
              <p className="text-body mt-2 max-w-[52ch]">
                Developer utilities with a CLI and a web app: fuzzy search,
                categories, one-click copy. Open source.
              </p>
              <div className="mt-3 flex gap-5">
                <a
                  href="https://alvaro-freire-devutil-toolkit.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-primary text-body-sm"
                >
                  Live <span className="arrow-ext">↗</span>
                </a>
                <a
                  href="https://github.com/alvaro-freire/devutil-toolkit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-primary text-body-sm"
                >
                  GitHub <span className="arrow-ext">↗</span>
                </a>
              </div>
            </article>
            <article data-reveal style={{ '--i': 1 }}>
              <h3 className="heading-3">Wordle League</h3>
              <p className="text-body mt-2 max-w-[52ch]">
                Wordle leagues with friends, sharing daily results. Built in a
                weekend at HackUPC 2022.
              </p>
              <div className="mt-3 flex gap-5">
                <a
                  href="https://wordleleague.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-primary text-body-sm"
                >
                  Live <span className="arrow-ext">↗</span>
                </a>
                <a
                  href="https://github.com/alvaro-freire/hackupc-2022"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-primary text-body-sm"
                >
                  GitHub <span className="arrow-ext">↗</span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}
