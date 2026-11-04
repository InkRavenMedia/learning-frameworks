import type { ChatMode } from '@/types/chat'

export const TRANSLATION_KEYS = {
  groupLabel: 'chat.modeSelector.label',
} as const

export const MODE_TRANSLATION_KEYS = {
  plain: 'chat.modeSelector.modes.plain',
  documents: 'chat.modeSelector.modes.documents',
  tools: 'chat.modeSelector.modes.tools',
} as const satisfies Record<ChatMode, string>

export const MODE_OPTIONS = [
  {
    value: 'plain',
    translationKey: MODE_TRANSLATION_KEYS.plain,
  },
  {
    value: 'documents',
    translationKey: MODE_TRANSLATION_KEYS.documents,
  },
  {
    value: 'tools',
    translationKey: MODE_TRANSLATION_KEYS.tools,
  },
] as const satisfies readonly {
  value: ChatMode
  translationKey: string
}[]
