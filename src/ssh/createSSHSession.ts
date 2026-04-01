export type SSHSession = {
  remoteCwd: string
}

export class SSHSessionError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'SSHSessionError'
  }
}

export async function createSSHSession(
  _opts: unknown,
  _progress?: unknown,
): Promise<SSHSession> {
  throw new SSHSessionError(
    'SSH remote support is unavailable in this source snapshot.',
  )
}

export function createLocalSSHSession(_opts: {
  cwd?: string
}): SSHSession {
  return {
    remoteCwd: _opts.cwd ?? process.cwd(),
  }
}

