import { createCloudStorage } from './cloud-storage.js'

const response = (status: number, body?: unknown) =>
  ({
    status,
    ok: status >= 200 && status < 300,
    json: async () => body,
  }) as Response

describe('cloud storage', () => {
  test('getItem returns the saved state', async () => {
    const fetchImpl = vitest.fn(async () =>
      response(200, { state: { money: 5 } })
    )
    const storage = createCloudStorage({ fetchImpl })

    expect(await storage.getItem('state')).toEqual({ money: 5 })
    expect(fetchImpl).toHaveBeenCalledWith('/api/save', {
      method: 'GET',
      credentials: 'same-origin',
    })
  })

  test('getItem returns null when there is no save yet', async () => {
    const storage = createCloudStorage({ fetchImpl: async () => response(404) })

    expect(await storage.getItem('state')).toBe(null)
  })

  test('setItem PUTs the state and returns it', async () => {
    const fetchImpl = vitest.fn(async () => response(204))
    const storage = createCloudStorage({ fetchImpl })

    expect(await storage.setItem('state', { money: 7 })).toEqual({ money: 7 })
    expect(fetchImpl).toHaveBeenCalledWith('/api/save', {
      method: 'PUT',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ state: { money: 7 } }),
    })
  })

  test('clear DELETEs the save', async () => {
    const fetchImpl = vitest.fn(async () => response(204))

    await createCloudStorage({ fetchImpl }).clear()
    expect(fetchImpl).toHaveBeenCalledWith('/api/save', {
      method: 'DELETE',
      credentials: 'same-origin',
    })
  })

  test('a 401 sends the player to the login page', async () => {
    const onUnauthorized = vitest.fn(async () => undefined as never)
    const storage = createCloudStorage({
      fetchImpl: async () => response(401),
      onUnauthorized,
    })

    await expect(storage.getItem('state')).rejects.toThrow('401')
    expect(onUnauthorized).toHaveBeenCalled()
  })

  test('failed saves throw', async () => {
    const storage = createCloudStorage({ fetchImpl: async () => response(500) })

    await expect(storage.setItem('state', {})).rejects.toThrow('500')
  })

  test('only the "state" key is supported', async () => {
    const storage = createCloudStorage({ fetchImpl: async () => response(200) })

    await expect(storage.getItem('other')).rejects.toThrow('"state"')
  })
})
