import Link from 'next/link'
import Art from '@/components/scenes/Art'

export const metadata = {
  title: 'Page not found',
}

// The root not-found tree is serialized into every page's RSC payload, so
// it stays small: two static drawings and no live layer. Her collar is off
// here, which is the joke.
export default function NotFound() {
  return (
    <section className="film-frame">
      <Art className="hero-sky" name="valley" />
      <Art className="hero-cow" name="cow" />
      <div className="container-wide relative pt-9 md:pt-24">
        <h1 className="heading-display max-w-[9ch]">Signal lost.</h1>
        <p className="text-lead text-primary mt-4 md:mt-6 max-w-[24ch]">
          This page doesn’t exist, or it moved.{' '}
          <Link href="/" className="underline underline-offset-4">Back to the farm</Link>
        </p>
      </div>
    </section>
  )
}
