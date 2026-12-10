import { siteConfig } from './site-config.js'

describe('siteConfig', () => {
  test('defaults to the placeholder brand and our home page', () => {
    expect(siteConfig.brandName).toBe('FARMNAME')
    expect(siteConfig.homeUrl).toBe('/')
  })

  test('online play and Shuffle are switched off', () => {
    expect(siteConfig.onlineEnabled).toBe(false)
    expect(siteConfig.shuffleEnabled).toBe(false)
  })

  test('cloud saves are off unless VITE_CLOUD_SAVES is "true"', () => {
    expect(siteConfig.cloudSaves).toBe(false)
  })
})
