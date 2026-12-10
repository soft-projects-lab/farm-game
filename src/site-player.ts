// The logged-in player of our site, loaded before the game boots.
export const sitePlayer: { nickname: string | null } = { nickname: null }

export const LOGIN_URL = '/login?next=/play/'

// Navigates away; the returned promise never settles so callers stop there.
export const goToLogin = (): Promise<never> => {
  window.location.assign(LOGIN_URL)
  return new Promise<never>(() => {})
}

type Options = {
  fetchImpl?: typeof fetch
  onUnauthorized?: () => Promise<never>
}

export const loadSitePlayer = async ({
  fetchImpl = (...args) => fetch(...args),
  onUnauthorized = goToLogin,
}: Options = {}): Promise<void> => {
  const res = await fetchImpl('/api/me', { credentials: 'same-origin' })

  if (res.status === 401) {
    await onUnauthorized()
    return
  }
  if (!res.ok) throw new Error(`Loading the player failed: ${res.status}`)
  const { nickname } = (await res.json()) as { nickname: string }

  sitePlayer.nickname = nickname
}
