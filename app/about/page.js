import Image from 'next/image'
import Link from 'next/link'
import Stage from '@/components/scenes/Stage'
import SectionAxis from '@/components/SectionAxis'
import { profile } from '@/lib/profile'

export const metadata = {
  title: 'About',
  description: 'Where I work, what I studied and what I take part in: Innogando, Trazea, Aurasia, HackUDC and The Atlantic Community.',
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
      'Innogando makes RUMI, the GPS collar for cattle. More than ten engineers build it, hardware and software, and I look after the software.',
      'Before that I worked on CoWtrol, the internal platform, on the move from SSH deploys to Kubernetes, and on the first agents and how to evaluate them.',
    ],
  },
  {
    name: aurasia.name,
    now: true,
    at: 26,
    dates: [['On my own time', `${aurasia.since} to present`]],
    body: [
      'It answers the WhatsApp of dental clinics in A Coruña and Ferrol when nobody there can. It’s still being tested.',
    ],
  },
  {
    name: trazea.name,
    now: true,
    at: 62,
    dates: [[`${trazea.role}, on my own time`, `${trazea.since} to present`]],
    body: [
      'Food safety records for restaurant kitchens, filled in from a photo of the label. It’s in both app stores and doesn’t make money yet.',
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
    body: ['Geospatial data processing and GIS tools.'],
  },
  {
    name: 'Computer Engineering',
    at: 40,
    dates: [['Universidade da Coruña', '2020 to 2024']],
  },
]

const community = [
  {
    label: profile.community.name,
    body: (
      <>
        An association in A Coruña that organizes tech events, like 1hack in
        November 2026. I’m a member. <Link href="/#community" className="link-primary">What we do</Link>
      </>
    ),
  },
  {
    label: 'Xuventude Mentoring Galicia',
    body: 'Galicia’s youth mentoring program. I take part as a mentor.',
  },
  {
    label: 'Xeración',
    body: 'Erasmus+ mobility projects. I coordinated them from 2023 to 2025.',
  },
  {
    label: 'HackUPC and FOSDEM',
    body: 'Participant. Wordle League came out of a weekend at HackUPC 2022.',
  },
]

export default function About() {
  return (
    <>
      <section className="pt-10 md:pt-20 pb-16 md:pb-24">
        <div className="container-wide grid gap-x-8 gap-y-8 md:grid-cols-12">
          <h1 className="heading-1 md:col-span-12">About</h1>
          <div className="md:col-span-7 max-w-[60ch] space-y-5">
            <p className="text-lead text-primary">
              I’m a software engineer. I work at Innogando, in Abadín, and on my own
              time on Trazea and Aurasia.
            </p>
            <p className="text-body">
              I joined Innogando in July 2022, when it was ten people and I was still
              at university. I studied Computer Engineering at Universidade da Coruña,
              with an Erasmus semester in Timișoara, Romania.
            </p>
            <p className="text-body">
              I’m {profile.age} and I live in {profile.location.town}, on the Galician coast.
            </p>
          </div>
          <Image src="/alvaro.jpg" alt="Álvaro Freire" width={1276} height={1280} sizes="(min-width: 768px) 280px, 144px" loading="eager" className="photo w-36 md:w-full md:max-w-[17.5rem] md:col-span-4 md:col-start-9 md:justify-self-end" />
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
            The student hackathon in A Coruña, run by GPUL, with more than 200
            participants. I’ve helped with three editions: sponsors and logistics.
          </p>
        </div>
      </section>

      <section className="pb-24 md:pb-36">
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
    </>
  )
}
