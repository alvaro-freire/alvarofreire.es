import Image from 'next/image'
import Link from 'next/link'
import Stage from '@/components/scenes/Stage'
import SectionAxis from '@/components/SectionAxis'
import { profile, identityLine } from '@/lib/profile'

export const metadata = {
  title: 'About',
  description: `Who I am and where I’ve worked. ${identityLine}.`,
}

const [aurasia, trazea] = profile.ventures

// One line through all of it, from now back to where it starts. `now` is what
// still goes on; `at`, how far across its lane the line is there, in %.
const way = [
  {
    name: profile.company.name,
    now: true,
    at: 74,
    dates: [
      [profile.role, `${profile.roleSince} to present`],
      ['Engineer', 'Jul 2022 to 2026'],
    ],
    body: [
      'Innogando makes RUMI, GPS collars used by thousands of farmers, from Abadín, Lugo. There are more than ten of us writing the software, across product, data and infrastructure, all working from one shared Claude Code setup.',
      'Before that, as an engineer, I built CoWtrol, the internal platform behind the operation. I also took the infrastructure from SSH deploys to Kubernetes on GKE with GitOps, and shipped the first agents and evals.',
    ],
  },
  {
    name: aurasia.name,
    now: true,
    at: 26,
    dates: [[aurasia.role ?? 'Building it', `${aurasia.since} to present`]],
    body: [
      `An AI WhatsApp receptionist for dental clinics in A Coruña and Ferrol: it answers outside business hours, proposes real slots, and hands every appointment to the staff to confirm. It’s ${aurasia.status}.`,
    ],
  },
  {
    name: trazea.name,
    now: true,
    at: 62,
    dates: [[trazea.role, `${trazea.since} to present`]],
    body: [
      'Food traceability and APPCC records for hospitality kitchens. Backend, mobile apps in both app stores, OCR pipeline, site and billing. Live, not making money yet.',
    ],
  },
  {
    name: 'Erasmus+',
    at: 30,
    dates: [['Universitatea de Vest din Timișoara, Romania', '2024']],
  },
  {
    name: 'Avansig',
    at: 70,
    dates: [['Software Engineer Intern', 'Sep to Dec 2023']],
    body: ['Geospatial data processing and GIS tooling.'],
  },
  {
    name: 'Computer Engineering',
    at: 40,
    dates: [['Universidade da Coruña', '2020 to 2024']],
  },
]

const practice = [
  {
    label: 'Measure first',
    body: 'An agent or a model output is not done when it demos well. It is done when it scores well on an eval built from real data. Benchmarks against real photographs, per-task evaluation, and observability from day one.',
  },
  {
    label: 'Context engineering',
    body: 'Most of what an AI tool does well or badly depends on what the model sees: shared context files, skills, hooks and subagents shaped to the team’s actual repos and conventions, maintained like any other piece of infrastructure.',
  },
  {
    label: 'Boring foundations',
    body: 'FastAPI and PostgreSQL by default. Docker from day one, CI/CD early. Kubernetes on GKE with GitOps via ArgoCD once scale demanded it, not before.',
  },
]

const community = [
  {
    label: profile.community.name,
    body: (
      <>
        {profile.community.role}. An association in A Coruña that connects
        talent, companies and research. In November 2026 we organized 1hack, a weekend of
        building with AI. <Link href="/#community" className="link-primary">What we do</Link>
      </>
    ),
  },
  {
    label: 'Xuventude Mentoring Galicia',
    body: 'Mentor in Galicia’s youth mentoring program.',
  },
  {
    label: 'Xeración',
    body: 'Coordinated Erasmus+ mobility projects (2023 to 2025).',
  },
  {
    label: 'HackUPC and FOSDEM',
    body: 'Recurring participant. Built Wordle League in a weekend at HackUPC 2022.',
  },
]

export default function About() {
  return (
    <>
      {/* The photo runs to the edge of the page, like every other picture here */}
      <section className="relative mb-16 md:mb-24">
        <div className="container-wide pt-10 md:pt-20">
          <h1 className="heading-1">About</h1>
        </div>
        <div className="photo photo-room max-md:my-8 md:absolute md:inset-y-0 md:right-0 md:w-[42%]">
          <Image src="/alvaro.jpg" alt="Álvaro Freire" width={1276} height={1280} sizes="(min-width: 1200px) 46vw, 100vw" quality={90} priority className="block w-full md:h-full object-cover" />
        </div>
        <div className="container-wide md:mt-12 md:pb-20">
          <div className="md:w-1/2 max-w-[60ch] space-y-5">
            <p className="text-lead text-primary">
              I write software for a living, and I build products alongside that.
            </p>
            <p className="text-body">
              Since July 2022 the day job has been Innogando, an agrotech company in
              Abadín, Lugo, where I started as an engineer and now look after the
              software team. Outside that job I co-founded Trazea and I’m building Aurasia.
            </p>
            <p className="text-body">
              I’m {profile.age}, based in {profile.location.town} on the Galician coast.
              I studied Computer Engineering at Universidade da Coruña, spent an
              Erasmus semester in Timișoara, and joined Innogando while still
              at university, when the company was ten people.
            </p>
            <p className="text-body">
              What keeps me at it is the gap between a demo and something a farmer, a
              cook or a receptionist uses on a Tuesday without thinking about it.
              Outside of work I help run tech events in A Coruña, and I mentor young
              professionals in Galicia.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container-wide">
          <SectionAxis label="Experience and education" />
          <ol className="way">
            {way.map((e, i) => (
              <li key={e.name} data-now={e.now} data-reveal style={{ '--i': i % 3, '--at': `${e.at}%` }}>
                <div className="way-lane" aria-hidden="true">
                  {way[i + 1] && (
                    <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                      <path d={`M${e.at} 0C${e.at} 46 ${way[i + 1].at} 54 ${way[i + 1].at} 100`} className="schematic-line" />
                    </svg>
                  )}
                  <span />
                </div>
                <div>
                  <h3>{e.name}</h3>
                  {e.dates.map(([what, when]) => (
                    <p key={what} className="text-body mt-2">
                      <span className="text-primary">{what}</span>
                      <span className="mono-label block">{when}</span>
                    </p>
                  ))}
                </div>
                {e.body && (
                  <div className="space-y-4">
                    {e.body.map((text) => <p key={text} className="text-body text-primary">{text}</p>)}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section>
        <Stage place="hall">
          <h2>HackUDC</h2>
        </Stage>
        <div className="container-wide pt-10 pb-20 md:pt-16 md:pb-28">
          <p className="text-lead text-primary max-w-[46ch]">
            The student hackathon in A Coruña. I’ve organized three editions with
            GPUL: sponsors, logistics and 200+ participants.
          </p>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container-wide">
          <SectionAxis label="Community" />
          <ul className="grid gap-x-8 gap-y-10 md:grid-cols-2">
            {community.map((c, i) => (
              <li key={c.label} data-reveal style={{ '--i': i % 2 }}>
                <h3 className="heading-3">{c.label}</h3>
                <p className="text-body mt-1 max-w-[56ch]">{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pb-24 md:pb-36">
        <div className="container-wide">
          <SectionAxis label="How I work" />
          <div className="grid md:grid-cols-3 gap-x-8 gap-y-10">
            {practice.map((p, i) => (
              <div key={p.label} data-reveal style={{ '--i': i }}>
                <h3 className="heading-3">{p.label}</h3>
                <p className="text-body mt-2">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
