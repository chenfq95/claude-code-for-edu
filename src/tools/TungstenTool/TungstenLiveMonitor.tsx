import React from 'react'

/**
 * Placeholder monitor for reconstructed snapshots where the live monitor
 * implementation is unavailable. Keep the component mounted no-op so REPL
 * can boot without feature regressions in unrelated flows.
 */
export function TungstenLiveMonitor(): React.ReactElement | null {
  return null
}

