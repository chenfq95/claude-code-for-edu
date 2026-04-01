export type ConnectorTextBlock = {
  type: 'connector_text'
  text: string
}

export type ConnectorTextDelta = {
  type: 'connector_text_delta'
  text: string
}

export function isConnectorTextBlock(v: unknown): v is ConnectorTextBlock {
  return (
    typeof v === 'object' &&
    v !== null &&
    (v as { type?: string }).type === 'connector_text'
  )
}
