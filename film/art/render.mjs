/**
 * Rasterises the plates to film/assets/plates. The PNGs are build output
 * (git-ignored): run `node film/art/render.mjs [name …]` to make them.
 */
import { createRequire } from 'node:module'
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { plates } from './plates.mjs'

const require = createRequire(import.meta.url)
let chromium
try { ({ chromium } = require('playwright')) } catch { ({ chromium } = createRequire('/opt/')('playwright')) }

const here = dirname(fileURLToPath(import.meta.url))
const out = join(here, '../assets/plates')
mkdirSync(out, { recursive: true })
const only = process.argv.slice(2)
const browser = await chromium.launch()
for (const [name, make] of Object.entries(plates)) {
  if (only.length && !only.some((o) => name.startsWith(o))) continue
  if (make.layers) { // flattened from plates already on disk
    const tmp = join(out, '_flat.html')
    writeFileSync(tmp, `<style>*{margin:0}img{position:absolute}</style>${make.layers.map(([n, x, y, width]) => `<img src="${n}.png" style="left:${x}px;top:${y}px;width:${width}px">`).join('')}`)
    const page = await browser.newPage({ viewport: { width: make.w, height: make.h } })
    await page.goto(`file://${tmp}`)
    await page.screenshot({ path: join(out, `${name}.png`) })
    await page.close()
    rmSync(tmp)
    console.log(name, 'flat')
    continue
  }
  const { w, h, scale = 1, svg, bg } = make()
  const page = await browser.newPage({ viewport: { width: Math.ceil(w), height: Math.ceil(h) }, deviceScaleFactor: scale })
  await page.setContent(`<style>*{margin:0}body{background:${bg ?? 'transparent'}}svg{display:block}</style>${svg}`)
  await page.screenshot({ path: join(out, `${name}.png`), omitBackground: !bg, clip: { x: 0, y: 0, width: w, height: h } })
  await page.close()
  console.log(name, `${w}x${h}@${scale}`)
}
await browser.close()
