import { computed } from 'vue'

import { TRANSLATION_KEYS } from '@/features/chat/conversation-sidebar-config'
import { useTranslations } from '@/i18n/use-translations'

export function useChatConversationSidebarTranslations() {
  const { translate } = useTranslations()

  return computed(() => ({
    historyLabel: translate(TRANSLATION_KEYS.historyLabel),
    heading: translate(TRANSLATION_KEYS.heading),
    newConversation: translate(TRANSLATION_KEYS.newConversation),
  }))
}
