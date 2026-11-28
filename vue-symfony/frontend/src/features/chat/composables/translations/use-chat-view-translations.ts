import { computed } from 'vue'

import { CHAT_VIEW_TRANSLATION } from '@/features/chat/chat-view-config'
import { TRANSLATION_KEYS } from '@/features/chat/conversation-sidebar-config'
import { PAGE_SECTION_TRANSLATION } from '@/features/layout/page-section-config'
import type { ChatSendRejection } from '@/features/workspace/workspace-types'
import { useTranslations } from '@/i18n/use-translations'

export function useChatViewTranslations() {
  const { translate } = useTranslations()

  return computed(() => ({
    conversationLabel: translate(PAGE_SECTION_TRANSLATION.conversation),
    welcome: {
      title: translate(CHAT_VIEW_TRANSLATION.welcome.title),
      secondLine: translate(CHAT_VIEW_TRANSLATION.welcome.secondLine),
      description: translate(CHAT_VIEW_TRANSLATION.welcome.description),
    },
    defaultConversationTitle: translate(TRANSLATION_KEYS.defaultConversationTitle),
    close: translate(CHAT_VIEW_TRANSLATION.close),
    history: translate(CHAT_VIEW_TRANSLATION.history),
    conversationLimit: translate(CHAT_VIEW_TRANSLATION.conversationLimit),
    rename: translate(CHAT_VIEW_TRANSLATION.rename),
    delete: translate(CHAT_VIEW_TRANSLATION.delete),
    conversationName: translate(CHAT_VIEW_TRANSLATION.conversationName),
    save: translate(CHAT_VIEW_TRANSLATION.save),
    cancel: translate(CHAT_VIEW_TRANSLATION.cancel),
    deleteDescription: (title: string) =>
      translate(CHAT_VIEW_TRANSLATION.deleteDescription, { title }),
    sourceRevision: (revision: number, order: number) =>
      translate(CHAT_VIEW_TRANSLATION.sourceRevision, { revision, order }),
    sendRejection: (reason: ChatSendRejection) =>
      translate(CHAT_VIEW_TRANSLATION.sendRejection[reason]),
  }))
}
