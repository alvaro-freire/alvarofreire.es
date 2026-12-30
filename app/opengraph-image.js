import { ImageResponse } from 'next/og'
import { profile } from '@/lib/profile'
import { plates } from '@/components/scenes/plates.mjs'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

export const alt = `An illustrated cow wearing a GPS collar looks straight at you, next to the headline “${profile.headline}”`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// The home page's first screen by day: rendered once at build time, with no
// access to a viewer's theme, so the inks are the light theme's.
const ink = { background: '#F2F3EF', primary: '#171B18', signal: '#E8B931' }
const uri = (svg) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`

export default async function Image() {
  const font = await readFile(join(process.cwd(), 'app/fonts/archivo-expanded-800.ttf'))
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: ink.background, color: ink.primary }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- satori */}
        <img src={uri(plates.valley.day())} width="1200" height="675" style={{ position: 'absolute', left: 0, top: -45 }} />
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- satori */}
        <img src={uri(plates.cow.day())} width="640" height="693" style={{ position: 'absolute', left: 628, top: 26 }} />
        <div style={{ position: 'absolute', left: 926, top: 475, width: 44, height: 44, borderRadius: 22, background: 'rgba(232, 185, 49, 0.35)' }} />
        <div style={{ position: 'absolute', left: 938, top: 487, width: 20, height: 20, borderRadius: 10, background: ink.signal }} />
        <div style={{ display: 'flex', flexDirection: 'column', padding: '68px 0 0 64px', fontFamily: 'Archivo' }}>
          <div style={{ display: 'flex', flexDirection: 'column', fontSize: 63, lineHeight: 1.03, letterSpacing: -1 }}>
            {profile.headlineLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>
          <div style={{ fontSize: 28, marginTop: 30 }}>{profile.name}</div>
          <div style={{ fontSize: 28 }}>alvarofreire.es</div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: 'Archivo', data: font, weight: 800, style: 'normal' }] }
  )
}
