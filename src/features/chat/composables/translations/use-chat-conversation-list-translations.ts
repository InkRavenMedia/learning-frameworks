import { computed } from 'vue'

import { TRANSLATION_KEYS } from '@/features/chat/conversation-sidebar-config'
import { useTranslations } from '@/i18n/use-translations'

export function useChatConversationListTranslations() {
  const { translate } = useTranslations()

  return computed(() => ({
    conversationsLabel: translate(TRANSLATION_KEYS.conversationsLabel),
    rename: translate(TRANSLATION_KEYS.rename),
    delete: translate(TRANSLATION_KEYS.delete),
  }))
}
