export async function writeServerLock(_payload: unknown): Promise<void> {
  return
}

export async function removeServerLock(): Promise<void> {
  return
}

export async function probeRunningServer(): Promise<
  | {
      pid: number
      httpUrl: string
    }
  | undefined
> {
  return undefined
}
