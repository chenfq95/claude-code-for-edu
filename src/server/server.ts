export type StartedServer = {
  port?: number
  stop: (_force?: boolean) => void
}

export function startServer(_config: { port?: number }): StartedServer {
  return {
    port: _config.port,
    stop: () => {},
  }
}
