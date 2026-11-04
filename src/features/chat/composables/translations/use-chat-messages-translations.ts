import { computed } from 'vue'

import { TRANSLATION_KEYS } from '@/features/chat/messages-config'
import { useTranslations } from '@/i18n/use-translations'

export function useChatMessagesTranslations() {
  const { translate } = useTranslations()

  return computed(() => ({
    sectionLabel: translate(TRANSLATION_KEYS.sectionLabel),
  }))
}
