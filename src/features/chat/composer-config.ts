import type { ChatMode } from '@/types/chat'

export const EVENTS = {
  submit: 'submit',
} as const

export const PLACEHOLDER_KEYS = {
  plain: 'chat.composer.placeholders.plain',
  documents: 'chat.composer.placeholders.documents',
  tools: 'chat.composer.placeholders.tools',
} as const satisfies Record<ChatMode, string>

export const TRANSLATION_KEYS = {
  formLabel: 'chat.composer.label',
  messageLabel: 'chat.composer.messageLabel',
  keyboardHint: 'chat.composer.keyboardHint',
  sendButtonLabel: 'chat.composer.send',
  disclaimer: {
    model: 'chat.composer.disclaimer.model',
    privacy: 'chat.composer.disclaimer.privacy',
  },
} as const
