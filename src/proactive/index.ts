let active = false

export function activateProactive(_source: string): void {
  active = true
}

export function isProactiveActive(): boolean {
  return active
}
