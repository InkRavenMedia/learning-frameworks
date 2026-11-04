import { computed } from 'vue'
import type { Ref } from 'vue'

import {
  MESSAGE_STATUS_TRANSLATION_KEYS,
  MESSAGE_TRANSLATION_KEYS,
} from '@/features/chat/messages-config'
import { MODE_TRANSLATION_KEYS } from '@/features/chat/mode-config'
import { useTranslations } from '@/i18n/use-translations'
import type { ChatMessageData, ChatMessageStatus } from '@/types/chat'

type VisibleMessageStatus = Exclude<ChatMessageStatus, 'complete'>

function hasVisibleStatus(status: ChatMessageStatus): status is VisibleMessageStatus {
  return status !== 'complete'
}

export function useChatMessageTranslations(message: Readonly<Ref<ChatMessageData>>) {
  const { translate } = useTranslations()

  return computed(() => {
    const status = message.value.status

    return {
      authorLabel: translate(
        message.value.role === 'assistant'
          ? MESSAGE_TRANSLATION_KEYS.assistantAuthorLabel
          : MESSAGE_TRANSLATION_KEYS.userAuthorLabel,
      ),
      demoLabel: translate(MESSAGE_TRANSLATION_KEYS.demoLabel),
      modeLabel: translate(MODE_TRANSLATION_KEYS[message.value.mode]),
      sourcesLabel: translate(MESSAGE_TRANSLATION_KEYS.sourcesLabel),
      sourceReference: (order: number) =>
        translate(MESSAGE_TRANSLATION_KEYS.sourceReference, { order }),
      statusLabel: hasVisibleStatus(status)
        ? translate(MESSAGE_STATUS_TRANSLATION_KEYS[status])
        : null,
    }
  })
}
