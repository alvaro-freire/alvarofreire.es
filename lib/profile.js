/**
 * Single source of truth for the CURRENT role, ventures, location and
 * contact channels. When something here changes, this file is the only
 * place to edit — see "Changing the current role" in AGENTS.md for the
 * pages that consume each field.
 */
export const profile = {
  name: 'Álvaro Freire',

  // What he does, broken where the thought breaks (the home sets one line
  // per entry from md up). `headline` below joins them for the OG image and
  // anything else that needs a plain string.
  headlineLines: ['I work on software', 'for farms, kitchens', 'and clinics.'],

  // The title is for the work history on /about and for JSON-LD, nowhere else
  role: 'Head of Software',
  roleSince: '2026',
  company: { name: 'Innogando', url: 'https://innogando.com' },

  // On his own time, most current first. `role` is for /about too.
  ventures: [
    { name: 'Aurasia', url: 'https://aurasia.es', role: null, since: '2026', status: 'being tested with dental clinics' },
    { name: 'Trazea', url: 'https://trazea.es', role: 'Co-founder', since: '2026', status: 'in production' },
  ],

  // The association and its hackathon. Facts from atlantic.community,
  // 1hack.eu (2027) and 1hack.eu's 2026 page.
  community: {
    name: 'The Atlantic Community',
    nameLines: ['The', 'Atlantic', 'Community'], // how the stage breaks it on a phone
    url: 'https://atlantic.community',
    event: { name: '1hack', url: 'https://1hack.eu' },
  },

  age: 24,
  location: {
    town: 'Ares',
    region: 'Galicia',
    country: 'Spain',
    coords: '43.43° N · 8.24° W',
    tz: 'CET/CEST',
  },

  // Contact channels. `public: false` keeps a profile out of /contact and
  // the footer while still listing it in JSON-LD sameAs (entity identity).
  channels: [
    { label: 'Email', value: 'hello@alvarofreire.es', href: 'mailto:hello@alvarofreire.es', public: true },
    { label: 'GitHub', value: 'alvaro-freire', href: 'https://github.com/alvaro-freire', public: true },
    { label: 'LinkedIn', value: 'alvvarofreire', href: 'https://linkedin.com/in/alvvarofreire', public: true },
    { label: 'X', value: 'alvvarofreire', href: 'https://x.com/alvvarofreire', public: true },
    { label: 'Instagram', value: 'alvvarofreire', href: 'https://instagram.com/alvvarofreire', public: false },
  ],

  // What the home closes on
  why: ['A farmer, a cook or a receptionist should get through a busy Tuesday without noticing the software.', 'That’s when it works.'],
}

profile.headline = profile.headlineLines.join(' ')

export const publicChannels = profile.channels.filter((c) => c.public)
export const email = profile.channels.find((c) => c.label === 'Email')
export const sameAs = profile.channels.filter((c) => c.href.startsWith('http')).map((c) => c.href)

export const metaDescription = 'Software for farms, kitchens and clinics: RUMI’s GPS collars at Innogando, food traceability with Trazea and a WhatsApp receptionist with Aurasia. How each one works and where it stands.'
