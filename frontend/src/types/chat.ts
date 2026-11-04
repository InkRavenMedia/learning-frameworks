export type ChatMode = 'plain' | 'documents' | 'tools'

export type ChatMessageRole = 'user' | 'assistant'

export type ChatMessageStatus = 'complete' | 'pending' | 'cancelled' | 'failed' | 'rejected'

export interface ChatConversation {
  id: string
  title: string
}

export interface ChatSource {
  id: string
  name: string
  order: number
}

export interface ChatMessageData {
  id: string
  role: ChatMessageRole
  content: string
  mode: ChatMode
  status: ChatMessageStatus
  sources: ChatSource[]
}

export interface ChatConversationState {
  id: string
  title: string | null
  messages: ChatMessageData[]
}
