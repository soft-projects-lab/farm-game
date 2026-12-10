// Maps a pixel onto a 4-step violet ramp of the Twilight palette by its
// luminance. Used by scripts/recolor-ui.ts to recolour the theme's UI
// background tiles: pixel art tiles only use a few colours, so this keeps
// their pattern and relative contrast.

type Rgba = [number, number, number, number]

const RAMP: Array<[number, number, number]> = [
  [0x12, 0x0e, 0x2a],
  [0x36, 0x2d, 0x68],
  [0x3b, 0x31, 0x70],
  [0x4a, 0x3f, 0x8a],
]

export const mapToTwilight = ([r, g, b, a]: ArrayLike<number> &
  Iterable<number>): Rgba => {
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
  const step = Math.min(RAMP.length - 1, Math.floor(lum * RAMP.length))
  const [nr, ng, nb] = RAMP[step]

  return [nr, ng, nb, a]
}
