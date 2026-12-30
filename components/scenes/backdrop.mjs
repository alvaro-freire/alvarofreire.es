/**
 * Renders the out-of-focus backdrops to public/backdrop/<name>-<hour>.avif.
 * Run it after changing the valley's art: node components/scenes/backdrop.mjs
 * Needs Playwright with Chromium and ffmpeg, like the film.
 */
import { createRequire } from 'node:module'
import { execFileSync } from 'node:child_process'
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { backdrops } from './plates.mjs'

const require = createRequire(import.meta.url)
let chromium
try { ({ chromium } = require('playwright')) } catch { ({ chromium } = createRequire('/opt/')('playwright')) }

const out = new URL('../../public/backdrop/', import.meta.url).pathname
mkdirSync(out, { recursive: true })
const browser = await chromium.launch()
// Ten bits and the codec's own film grain (drawn by the decoder, it weighs
// nothing), so that the long dark gradients don't show their steps
const AVIF = ['-vf', 'scale=out_range=full:out_color_matrix=bt709,format=yuv444p10le', '-color_range', 'pc', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'iec61966-2-1', '-c:v', 'libaom-av1', '-still-picture', '1', '-crf', '28', '-b:v', '0', '-cpu-used', '2', '-aom-params', 'film-grain-test=5']
const page = await browser.newPage({ viewport: { width: 1600, height: 900 } })
for (const [name, hours] of Object.entries(backdrops)) {
  for (const [hour, draw] of Object.entries(hours)) {
    await page.setContent(`<body style="margin:0"><img width="1600" src="data:image/svg+xml;base64,${Buffer.from(draw()).toString('base64')}">`)
    await page.waitForFunction(() => document.images[0].complete)
    const png = `${out}${name}-${hour}.png`
    writeFileSync(png, await page.screenshot())
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', png, ...AVIF, png.replace('.png', '.avif')])
    rmSync(png)
  }
}
await browser.close()
