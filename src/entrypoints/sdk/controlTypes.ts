import type { JSONRPCMessage } from '@modelcontextprotocol/sdk/types.js'

export type SDKControlInitializeRequest = {
  subtype: 'initialize'
  [key: string]: unknown
}

export type SDKControlInitializeResponse = {
  ok?: boolean
  [key: string]: unknown
}

export type SDKControlMcpSetServersResponse = {
  ok?: boolean
  [key: string]: unknown
}

export type SDKControlReloadPluginsResponse = {
  ok?: boolean
  [key: string]: unknown
}

export type SDKControlRequest = {
  request_id: string
  request: { subtype: string; [key: string]: unknown }
}

export type SDKControlResponse = {
  request_id: string
  response?: unknown
}

export type StdinMessage = JSONRPCMessage | Record<string, unknown>

export type StdoutMessage =
  | JSONRPCMessage
  | Record<string, unknown>
  | {
      type: 'stream_event'
      uuid: string
      session_id: string
      parent_tool_use_id: string | null
      event: Record<string, unknown>
    }

export type SDKPartialAssistantMessage = {
  type: 'stream_event'
  uuid: string
  session_id: string
  parent_tool_use_id: string | null
  event:
    | {
        type: 'message_start'
        message: { id: string }
      }
    | {
        type: 'content_block_delta'
        index: number
        delta: { type: string; text?: string }
      }
    | Record<string, unknown>
}
