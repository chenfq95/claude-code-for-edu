export function createServerLogger(): {
  info: (..._args: unknown[]) => void
  warn: (..._args: unknown[]) => void
  error: (..._args: unknown[]) => void
} {
  return {
    info: () => {},
    warn: () => {},
    error: () => {},
  }
}
