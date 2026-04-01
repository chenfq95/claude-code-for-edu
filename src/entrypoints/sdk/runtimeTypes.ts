import type { JSONRPCMessage } from '@modelcontextprotocol/sdk/types.js'

export type EffortLevel = 'low' | 'medium' | 'high' | 'max'

export type AnyZodRawShape = Record<string, unknown>
export type InferShape<T> = T extends Record<string, unknown>
  ? { [K in keyof T]: unknown }
  : Record<string, unknown>

export type SDKSessionInfo = {
  id: string
  title?: string
  createdAt?: string
  updatedAt?: string
}

export type SessionMessage = {
  id?: string
  role?: string
  content?: unknown
}

export type SDKSession = {
  id: string
}

export type SDKSessionOptions = Record<string, unknown>
export type InternalOptions = Record<string, unknown>
export type Options = Record<string, unknown>

export type InternalQuery = AsyncIterable<unknown>
export type Query = AsyncIterable<unknown>

export type ListSessionsOptions = Record<string, unknown>
export type GetSessionInfoOptions = Record<string, unknown>
export type GetSessionMessagesOptions = Record<string, unknown>
export type SessionMutationOptions = Record<string, unknown>
export type ForkSessionOptions = Record<string, unknown>
export type ForkSessionResult = { sessionId?: string }

export type McpSdkServerConfigWithInstance = Record<string, unknown>

export type SdkMcpToolDefinition<Schema = AnyZodRawShape> = {
  name?: string
  description?: string
  inputSchema?: Schema
}

export type ModelInfo = {
  id?: string
  display_name?: string
}

export type SDKStatus = {
  status?: string
}

export type SDKUserMessage = {
  type?: string
  message?: unknown
  session_id?: string
  parent_tool_use_id?: string | null
}

export type SDKUserMessageReplay = SDKUserMessage

export type SDKMessage = {
  type: string
  session_id?: string
  parent_tool_use_id?: string | null
  message?: unknown
}

export type SDKResultMessage = {
  type?: string
  message?: unknown
}

export type SDKControlRequest = {
  request_id: string
  request: { subtype: string; [key: string]: unknown }
}

export type SDKControlResponse = {
  request_id: string
  response?: unknown
}

export type PermissionResult = {
  decision?: 'allow' | 'deny'
  reason?: string
}

export type McpServerConfigForProcessTransport = Record<string, unknown>

export type McpServerStatus = {
  name?: string
  status?: string
}

export type RewindFilesResult = {
  success?: boolean
}

export type HookEvent = {
  hook?: string
  payload?: unknown
}

export type HookCallbackMatcher = {
  matcher?: string
}

export type CanUseTool = (
  toolName: string,
  input?: Record<string, unknown>,
) => Promise<boolean> | boolean

export type McpServerConfig = Record<string, unknown>

export type ScheduledTaskWatcherOptions = Record<string, unknown>

export type MissedTask = {
  id?: string
  title?: string
}

export type ConnectRemoteControlOptions = {
  onMessage?: (msg: JSONRPCMessage) => void
}
