// Recolours the theme's UI background tiles in src/img/ui to the Twilight
// palette, in place. Run it on the original (upstream) PNGs only:
//
//   git checkout <upstream-ref> -- src/img/ui   # if re-running
//   npm run recolor-ui
//
// Ground and seasonal art (grass, dirt, forest floor, floorboard, winter,
// jack-o'-lantern) is deliberately left alone.
import fs from 'node:fs'
import path from 'node:path'

import configureJimp from '@jimp/custom'
import jimpPng from '@jimp/png'

import { mapToTwilight } from '../src/styles/twilightRamp.js'

export const FILES = [
  'blue-stripe-bg',
  'light-blue-stripe-bg',
  'blue-polka-bg',
  'brown-dot-bg',
  'yellow-dot-bg',
  'lavender-dot-bg',
  'green-dot-bg',
  'gray-stripe-bg',
  'hay-bg',
]

// The same Jimp setup the game uses in src/utils/getCowImage.ts.
const Jimp = configureJimp({ types: [jimpPng] })

// Some of the upstream PNGs carry extra bytes after the IEND chunk, which the
// PNG decoder rejects. Everything after IEND (+ its 4-byte CRC) is ignored by
// browsers anyway, so drop it.
const readPngWithoutTrailingData = (file: string) => {
  const buffer = fs.readFileSync(file)
  const iend = buffer.lastIndexOf('IEND')

  return iend === -1 ? buffer : buffer.subarray(0, iend + 8)
}

const recolorFile = async (file: string) => {
  const image = await Jimp.read(readPngWithoutTrailingData(file))
  const { data } = image.bitmap

  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b, a] = mapToTwilight(data.subarray(i, i + 4))
    data[i] = r
    data[i + 1] = g
    data[i + 2] = b
    data[i + 3] = a
  }

  await image.writeAsync(file)
}

for (const name of FILES) {
  await recolorFile(path.join('src/img/ui', `${name}.png`))
  console.log(`recoloured ${name}.png`)
}
