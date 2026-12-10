import { mapToTwilight } from './twilightRamp.js'

describe('mapToTwilight', () => {
  test('dark pixels map to the dark end of the ramp, light to the light end', () => {
    expect(mapToTwilight([0, 0, 0, 255])).toEqual([0x12, 0x0e, 0x2a, 255])
    expect(mapToTwilight([255, 255, 255, 255])).toEqual([0x4a, 0x3f, 0x8a, 255])
  })

  test('alpha is preserved', () => {
    expect(mapToTwilight([255, 255, 255, 0])[3]).toBe(0)
  })
})
