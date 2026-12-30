import { profile, publicChannels } from '@/lib/profile'

export const metadata = {
  title: 'Contact',
  description: `Where to find Álvaro Freire: ${publicChannels.map((c) => c.label).join(', ')}.`,
}

export default function Contact() {
  return (
    <section className="contact pt-16 md:pt-24 pb-20 md:pb-32">
      <div className="container-wide">
        <h1 className="heading-1">Contact</h1>
        <p className="text-lead text-primary mt-6 max-w-[44ch]">
          If you’re building something similar, or want to talk about anything on
          this site, write to me. Email is the reliable channel.
        </p>
        <dl className="mt-14 md:mt-20 border-t border-border divide-y divide-border">
          {publicChannels.map((c) => {
            const external = c.href.startsWith('http')
            return (
              <div key={c.label} className="grid md:grid-cols-12 items-baseline gap-x-8 gap-y-1 py-6 md:py-8">
                <dt className="mono-label md:col-span-3">{c.label}</dt>
                <dd className="md:col-span-9">
                  <a
                    href={c.href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="channel-link"
                  >
                    {c.value}
                    {external ? <span className="arrow-ext text-secondary"> ↗</span> : null}
                  </a>
                </dd>
              </div>
            )
          })}
        </dl>
        <p className="mono-label mt-8">
          {profile.location.town}, {profile.location.region}, {profile.location.country}. {profile.location.tz}
        </p>
      </div>
    </section>
  )
}
