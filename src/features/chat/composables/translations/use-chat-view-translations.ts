import { computed } from 'vue'

import { TRANSLATION_KEYS } from '@/features/chat/conversation-sidebar-config'
import { useTranslations } from '@/i18n/use-translations'

export function useChatViewTranslations() {
  const { translate } = useTranslations()

  return computed(() => ({
    defaultConversationTitle: translate(TRANSLATION_KEYS.defaultConversationTitle),
  }))
}
