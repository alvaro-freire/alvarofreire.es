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

const experience = [
  {
    role: profile.role,
    org: profile.company.name,
    period: `${profile.roleSince} to present`,
    body: 'Innogando makes RUMI, GPS collars used by thousands of farmers, from Abadín, Lugo. I run the software team: nine people across product, data and infrastructure. The agents, the evals and the shared Claude Code setup on the Work page come from this period.',
  },
  {
    role: 'Engineer',
    org: profile.company.name,
    period: 'Jul 2022 to 2026',
    body: 'Joined in July 2022 while still at university, when the whole company was ten people. Built CoWtrol, the internal platform behind the operation; took the infrastructure from SSH deploys to Kubernetes on GKE with GitOps; shipped the first agents and evals.',
  },
  {
    role: null,
    org: aurasia.name,
    period: `${aurasia.since} to present`,
    body: `${aurasia.verb} an AI WhatsApp receptionist for dental clinics in A Coruña and Ferrol: it answers outside business hours, proposes real slots, and hands every appointment to the staff to confirm. Live at aurasia.es, ${aurasia.status}.`,
  },
  {
    role: trazea.role,
    org: trazea.name,
    period: `${trazea.since} to present`,
    body: 'Food traceability and APPCC records for hospitality kitchens. Backend, mobile apps in both app stores, OCR pipeline, site and billing. Favorable technical report from the Food Safety Service of the Xunta de Galicia. Live, not making money yet.',
  },
  {
    role: 'Software Engineer Intern',
    org: 'Avansig',
    period: 'Sep to Dec 2023',
    body: 'Geospatial data processing and GIS tooling.',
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
        {profile.community.role}. We connect talent, industry and research from A
        Coruña, and in November 2026 we organized 1hack, a weekend of building with
        AI. <Link href="/#community" className="link-primary">What we do</Link>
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

const education = [
  { period: '2020 to 2024', title: 'Computer Engineering', place: 'Universidade da Coruña' },
  { period: '2024', title: 'Erasmus+', place: 'Universitatea de Vest din Timișoara, Romania' },
]

function Rows({ children }) {
  return <div className="divide-y divide-border">{children}</div>
}

export default function About() {
  return (
    <>
      <section className="pt-16 md:pt-24 pb-20 md:pb-28">
        <div className="container-wide grid gap-x-8 gap-y-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <h1 className="heading-1">About</h1>
            <div className="mt-8 md:mt-12 max-w-[60ch] space-y-5">
              <p className="text-lead text-primary">
                I write software for a living, and I build products alongside that.
              </p>
              <p className="text-body">
                Since July 2022 the day job has been Innogando, an agrotech company in
                Abadín, Lugo, where I started as an engineer and have run the software
                team since 2026. The products are Trazea, which I co-founded, and Aurasia.
              </p>
              <p className="text-body">
                I’m {profile.age}, based in {profile.location.town} on the Galician coast.
                I studied Computer Engineering at Universidade da Coruña, spent an
                Erasmus semester in Timișoara, and joined Innogando while still
                in school, when the company was ten people.
              </p>
              <p className="text-body">
                What keeps me at it is the gap between a demo and something a farmer, a
                cook or a receptionist uses on a Tuesday without thinking about it.
                Outside of work I’m a founding member of The Atlantic Community, where
                we organize 1hack, and I mentor young professionals in Galicia.
              </p>
            </div>
          </div>
          <figure className="md:col-span-5 lg:col-span-4 lg:col-start-9">
            <Image src="/alvaro.jpg" alt="Álvaro Freire" width={1276} height={1280} sizes="(min-width: 1024px) 400px, (min-width: 768px) 40vw, 90vw" priority className="block w-full h-auto" />
            <figcaption className="mono-label mt-3">
              {profile.location.coords}
              <br />
              {profile.location.town}, {profile.location.region}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container-wide">
          <SectionAxis label="Experience" />
          <Rows>
            {experience.map((e, i) => (
              <article key={`${e.org}-${e.period}`} className="grid md:grid-cols-12 gap-x-8 gap-y-2 py-8 first:pt-0" data-reveal style={{ '--i': i }}>
                <p className="mono-label md:col-span-3 pt-1.5">{e.period}</p>
                <div className="md:col-span-9">
                  <h3 className="heading-2">
                    {e.org}
                    {e.role && <span className="block font-sans font-normal text-body text-secondary mt-1">{e.role}</span>}
                  </h3>
                  <p className="text-body text-primary mt-3 max-w-[66ch]">{e.body}</p>
                </div>
              </article>
            ))}
          </Rows>
        </div>
      </section>

      <section>
        <Stage place="hall">
          <h2>HackUDC</h2>
        </Stage>
        <div className="container-wide pt-10 pb-20 md:pt-16 md:pb-28 grid gap-x-8 gap-y-14 md:grid-cols-12">
          <p className="text-lead text-primary md:col-span-5 max-w-[34ch]">
            The student hackathon in A Coruña. I’ve organized three editions with
            GPUL: sponsors, logistics and 200+ participants.
          </p>
          <ul className="md:col-span-6 md:col-start-7 divide-y divide-border">
            {community.map((c, i) => (
              <li key={c.label} className="py-5 first:pt-0" data-reveal style={{ '--i': i }}>
                <h3 className="heading-3">{c.label}</h3>
                <p className="text-body mt-1 max-w-[56ch]">{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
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

      <section className="pb-24 md:pb-36">
        <div className="container-wide">
          <SectionAxis label="Education" />
          <div className="grid gap-x-8 gap-y-8 md:grid-cols-3">
            {education.map((e, i) => (
              <div key={e.title} data-reveal style={{ '--i': i }}>
                <h3 className="heading-3">{e.title}</h3>
                <p className="text-body mt-1">{e.place}</p>
                <p className="mono-label mt-1">{e.period}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
