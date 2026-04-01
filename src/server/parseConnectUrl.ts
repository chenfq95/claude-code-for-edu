export function parseConnectUrl(url: string): {
  serverUrl: string
  authToken: string | undefined
} {
  try {
    const u = new URL(url)
    const token = u.searchParams.get('authToken') ?? undefined
    return {
      serverUrl: `${u.protocol}//${u.host}`,
      authToken: token,
    }
  } catch {
    return {
      serverUrl: url,
      authToken: undefined,
    }
  }
}
