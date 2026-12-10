import { colors } from './tokens.js'

describe('Twilight tokens', () => {
  test('exposes the Twilight palette', () => {
    expect(colors.twilight).toEqual({
      header: '#2b2350',
      page: '#3b3170',
      stripe: '#362d68',
      card: '#4a3f8a',
      outline: '#120e2a',
      text: '#e9e4ff',
      gold: '#ffd86b',
      magenta: '#c2408a',
      cta: '#ff7a59',
      crystal: '#7ef0ff',
    })
  })

  test('cards and dialogs use Twilight colours', () => {
    expect(colors.cardBackground).toBe('#4a3f8a')
    expect(colors.cardBackgroundNested).toBe('#3b3170')
    expect(colors.cardOutline).toBe('#120e2a')
    expect(colors.dialogOutline).toBe('#120e2a')
  })
})
