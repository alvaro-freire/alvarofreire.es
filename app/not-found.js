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
      <div className="film-still">
        <Art className="hero-sky" name="valley" />
        <div className="hero-words">
          <h1 className="heading-display">Signal <br className="max-md:hidden" />lost.</h1>
          <p className="text-lead text-primary mt-4 md:mt-6 max-w-[24ch]">
            This page doesn’t exist, or it moved.{' '}
            <Link href="/" className="underline underline-offset-4">Back to the farm</Link>
          </p>
        </div>
        <div className="hero-ground">
          <Art className="hero-cow" name="cow" />
        </div>
      </div>
    </section>
  )
}
