import { computed } from 'vue'

import { TRANSLATION_KEYS } from '@/features/chat/context-sidebar-config'
import { useTranslations } from '@/i18n/use-translations'

export function useChatContextSidebarTranslations() {
  const { translate } = useTranslations()

  return computed(() => ({
    label: translate(TRANSLATION_KEYS.label),
  }))
}
