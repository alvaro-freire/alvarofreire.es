import Stage from '@/components/scenes/Stage'
import { boxes } from '@/components/scenes/plates.mjs'
import { ares } from '@/components/scenes/live'
import { profile, publicChannels, email } from '@/lib/profile'

export const metadata = {
  title: 'Contact',
  description: `Where to find Álvaro Freire: ${publicChannels.map((c) => c.label).join(', ')}.`,
}

/**
 * The page is the end of the day itself: the harbour every other page
 * closes with comes first here, with the address in its sky, and the
 * footer under it is only the last line (see `.contact` in globals.css).
 */
export default function Contact() {
  return (
    <div className="contact after-dark after-dark-deep bg-background">
      <Stage place="ares" box={boxes.ares} hour="night" live={ares} first>
        <h1 translate="yes">Contact</h1>
        <a href={email.href}>{email.value}</a>
      </Stage>
      <section className="container-wide pt-10 md:pt-16 grid md:grid-cols-12 gap-x-8 gap-y-10">
        <div className="md:col-span-5">
          <p className="text-lead text-primary max-w-[34ch]">
            If you’re building something similar, or want to talk about anything on
            this site, write to me. Email is the reliable channel.
          </p>
          <p className="mono-label mt-6">
            {profile.location.town}, {profile.location.region}, {profile.location.country}. {profile.location.tz}
          </p>
        </div>
        <dl className="md:col-span-7 lg:col-span-6 lg:col-start-7 border-t border-border divide-y divide-border">
          {publicChannels.filter((c) => c !== email).map((c) => (
            <div key={c.label} className="grid grid-cols-[6rem_1fr] items-baseline py-4 md:py-5">
              <dt className="mono-label">{c.label}</dt>
              <dd>
                <a href={c.href} target="_blank" rel="noopener noreferrer" className="channel-link">
                  {c.value}<span className="arrow-ext text-secondary"> ↗</span>
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  )
}
