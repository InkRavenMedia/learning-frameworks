import type { ChatMode } from '@/types/chat'

export const EVENTS = {
  select: 'select',
} as const

export const TRANSLATION_KEYS = {
  groupLabel: 'chat.suggestions.label',
} as const

export const SUGGESTION_KEYS = {
  plain: [
    'chat.suggestions.plain.rag',
    'chat.suggestions.plain.mcp',
    'chat.suggestions.plain.architecture',
  ],
  documents: [
    'chat.suggestions.documents.ragWorkflow',
    'chat.suggestions.documents.mcpDifference',
    'chat.suggestions.documents.migration',
  ],
  tools: [
    'chat.suggestions.tools.listDocuments',
    'chat.suggestions.tools.searchOverlap',
    'chat.suggestions.tools.readMcp',
  ],
} as const satisfies Record<ChatMode, readonly string[]>
