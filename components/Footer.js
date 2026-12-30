import Link from 'next/link'
import Stage from '@/components/scenes/Stage'
import { boxes } from '@/components/scenes/plates.mjs'
import { ares } from '@/components/scenes/live'
import { profile, publicChannels, email } from '@/lib/profile'

const social = publicChannels.filter((c) => c.href.startsWith('http'))

/**
 * Every page ends where the day does: Ares, at night, in both themes.
 * The yellow line that crosses the site stops there.
 */
export default function Footer({ links }) {
  return (
    <footer className="after-dark after-dark-deep bg-background">
      <Stage place="ares" box={boxes.ares} hour="night" live={ares}>
        <p>{profile.name}</p>
      </Stage>
      <div className="container-wide pt-10 pb-10 md:pt-14">
        <div className="grid gap-x-8 gap-y-10 md:grid-cols-12 md:items-end">
          <div className="footer-write md:col-span-8">
            <p className="text-body">Write to me. Email is the reliable channel.</p>
            <a href={email.href} className="footer-mail">{email.value}</a>
          </div>
          <p className="footer-where mono-label md:col-span-4 md:text-right">
            {profile.location.coords}
            <br />
            {profile.location.town}, {profile.location.region}
          </p>
        </div>

        <div className="mt-12 md:mt-16 pt-5 border-t border-border flex flex-col md:flex-row md:items-center md:justify-between gap-x-8 gap-y-3">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6">
            {links.map((n) => (
              <Link key={n.href} href={n.href} className="link-subtle text-body-sm inline-block py-1.5">{n.label}</Link>
            ))}
            {social.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="link-subtle text-body-sm inline-block py-1.5">
                {s.label} <span className="arrow-ext">↗</span>
              </a>
            ))}
          </nav>
          <p className="mono-label">© {new Date().getFullYear()} {profile.name}</p>
        </div>
      </div>
    </footer>
  )
}
