import './globals.css'
import { ViewTransition } from 'react'
import localFont from 'next/font/local'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import MotionObserver from '@/components/MotionObserver'
import { getAllPosts } from '@/lib/posts'
import { profile, email, metaDescription, sameAs } from '@/lib/profile'

// A plain inline script, which the parser runs before first paint. Not
// next/script: its beforeInteractive only queues the code until Next's
// runtime has loaded, and a stored theme would flash. It applies that theme
// and marks the document as JS-capable, which is what gates every reveal in
// globals.css. Without a stored theme the CSS media query is enough.
const initScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark'){d.setAttribute('data-theme',t)}}catch(e){}})()`

// All self-hosted and cut to what the site prints (app/fonts/subset.py):
// 44 kB for the three faces of the first screen, where Google's files are
// 143. The first paint waits for them, so their size is the one that matters.
const archivo = localFont({
  src: './fonts/archivo-expanded.woff2',
  weight: '700 800',
  display: 'swap',
  variable: '--font-archivo',
  adjustFontFallback: 'Arial',
})

// Condensed figures: below the fold, so they are fetched when reached
const numerals = localFont({
  src: './fonts/archivo-numerals.woff2',
  weight: '700',
  display: 'swap',
  preload: false,
  variable: '--font-archivo-numerals',
})

const instrumentSans = localFont({
  src: './fonts/instrument-400.woff2',
  weight: '400',
  display: 'swap',
  variable: '--font-instrument',
})

const splineSansMono = localFont({
  src: './fonts/spline-mono-400.woff2',
  weight: '400',
  display: 'swap',
  variable: '--font-spline',
  adjustFontFallback: false,
})

const description = metaDescription

export const metadata = {
  title: {
    default: 'Álvaro Freire',
    template: '%s, Álvaro Freire',
  },
  description,
  metadataBase: new URL('https://alvarofreire.es'),
  alternates: {
    types: {
      'application/rss+xml': '/rss.xml',
    },
  },
  openGraph: {
    title: 'Álvaro Freire',
    description,
    url: 'https://alvarofreire.es',
    siteName: 'Álvaro Freire',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Álvaro Freire',
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F2F3EF' },
    { media: '(prefers-color-scheme: dark)', color: '#10130F' },
  ],
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  url: 'https://alvarofreire.es',
  jobTitle: profile.role,
  worksFor: {
    '@type': 'Organization',
    name: profile.company.name,
    url: profile.company.url,
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: profile.location.town,
    addressRegion: profile.location.region,
    addressCountry: 'ES',
  },
  memberOf: {
    '@type': 'Organization',
    name: profile.community.name,
    url: profile.community.url,
  },
  sameAs,
}

const navLinks = [
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
]

export default function RootLayout({ children }) {
  // The blog only appears in the navigation once there is a published post.
  const hasPosts = getAllPosts().length > 0
  const links = navLinks.filter((l) => hasPosts || l.href !== '/blog')

  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${archivo.variable} ${numerals.variable} ${instrumentSans.variable} ${splineSansMono.variable} antialiased`}
    >
      <body className="font-sans bg-background text-primary min-h-screen flex flex-col">
        <script dangerouslySetInnerHTML={{ __html: initScript }} />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Navigation links={links} email={email} />
        <main id="main" className="relative flex-1 pt-16">
          <ViewTransition default="vt-page">
            <div>{children}</div>
          </ViewTransition>
        </main>
        <Footer links={links} />
        <MotionObserver />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  )
}
