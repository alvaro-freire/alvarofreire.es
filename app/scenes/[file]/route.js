import { plates } from '@/components/scenes/plates.mjs'

// Every scene layer as a static file, one per hour: /scenes/<name>-day.svg
// (light theme) and /scenes/<name>-night.svg (dark theme).
export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return Object.entries(plates).flatMap(([name, hours]) => Object.keys(hours).map((hour) => ({ file: `${name}-${hour}.svg` })))
}

export async function GET(_request, { params }) {
  const { file } = await params
  const [, name, hour] = file.match(/^([\w-]+)-(day|night)\.svg$/)
  return new Response(plates[name][hour](), { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' } })
}
