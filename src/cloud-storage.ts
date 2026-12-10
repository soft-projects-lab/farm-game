import { goToLogin } from './site-player.js'

// Same shape as the localforage instance the game is given (it only uses
// getItem/setItem/clear with the 'state' key), backed by our site's API.
type Options = {
  fetchImpl?: typeof fetch
  onUnauthorized?: () => Promise<never>
}

const onlyState = (key: string) => {
  if (key !== 'state') {
    throw new Error(`Cloud saves only support the "state" key, got "${key}"`)
  }
}

export const createCloudStorage = ({
  fetchImpl = (...args) => fetch(...args),
  onUnauthorized = goToLogin,
}: Options = {}) => {
  const request = async (method: string, state?: unknown) => {
    const init: RequestInit = { method, credentials: 'same-origin' }

    if (state !== undefined) {
      init.headers = { 'Content-Type': 'application/json' }
      init.body = JSON.stringify({ state })
    }
    const res = await fetchImpl('/api/save', init)

    if (res.status === 401) await onUnauthorized()
    return res
  }

  return {
    async getItem<T = unknown>(key: string): Promise<T | null> {
      onlyState(key)
      const res = await request('GET')

      if (res.status === 404) return null
      if (!res.ok) throw new Error(`Loading the save failed: ${res.status}`)
      return ((await res.json()) as { state: T }).state
    },
    async setItem<T>(key: string, value: T): Promise<T> {
      onlyState(key)
      const res = await request('PUT', value)

      if (!res.ok) throw new Error(`Saving failed: ${res.status}`)
      return value
    },
    async clear(): Promise<void> {
      const res = await request('DELETE')

      if (!res.ok) throw new Error(`Clearing the save failed: ${res.status}`)
    },
  }
}

export const cloudStorage = createCloudStorage()
