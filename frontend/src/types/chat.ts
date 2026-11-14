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
  text: string
  revision: number
}

export interface ChatMessageData {
  id: string
  role: ChatMessageRole
  content: string
  mode: ChatMode
  status: ChatMessageStatus
  sources: ChatSource[]
}
