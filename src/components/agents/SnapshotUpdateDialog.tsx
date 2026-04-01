export function buildMergePrompt(agentType: string, scope: string): string {
  return `Please merge the latest memory snapshot for agent "${agentType}" (${scope}).`
}

