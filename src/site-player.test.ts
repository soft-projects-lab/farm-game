import { loadSitePlayer, sitePlayer } from './site-player.js'

const response = (status: number, body?: unknown) =>
  ({
    status,
    ok: status >= 200 && status < 300,
    json: async () => body,
  }) as Response

describe('loadSitePlayer', () => {
  beforeEach(() => {
    sitePlayer.nickname = null
  })

  test('stores the nickname from /api/me', async () => {
    const fetchImpl = vitest.fn(async () => response(200, { nickname: 'Ann' }))

    await loadSitePlayer({ fetchImpl })
    expect(fetchImpl).toHaveBeenCalledWith('/api/me', {
      credentials: 'same-origin',
    })
    expect(sitePlayer.nickname).toBe('Ann')
  })

  test('sends a logged-out player to the login page', async () => {
    const onUnauthorized = vitest.fn(async () => undefined as never)

    await loadSitePlayer({
      fetchImpl: async () => response(401),
      onUnauthorized,
    })
    expect(onUnauthorized).toHaveBeenCalled()
    expect(sitePlayer.nickname).toBe(null)
  })

  test('throws on other errors', async () => {
    await expect(
      loadSitePlayer({ fetchImpl: async () => response(500) })
    ).rejects.toThrow('500')
  })
})
