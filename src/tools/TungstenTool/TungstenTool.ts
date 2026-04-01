import { z } from 'zod/v4'
import { buildTool } from '../../Tool.js'

export const TungstenTool = buildTool({
  name: 'Tungsten',
  inputSchema: z.strictObject({}),
  async call() {
    return { data: { ok: true } }
  },
  async description() {
    return 'Internal tungsten tool (stubbed in this source snapshot).'
  },
  userFacingName() {
    return 'Tungsten'
  },
  isReadOnly() {
    return true
  },
  isConcurrencySafe() {
    return true
  },
  maxResultSizeChars: 1024,
  renderToolUseMessage() {
    return null
  },
  mapToolResultToToolResultBlockParam() {
    return {
      type: 'text',
      text: 'Tungsten stub',
    }
  },
  prompt: async () => 'Tungsten tool unavailable in this build.',
})
