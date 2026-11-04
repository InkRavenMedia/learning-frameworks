import { computed } from 'vue'

import { MODE_OPTIONS, TRANSLATION_KEYS } from '@/features/chat/mode-config'
import { useTranslations } from '@/i18n/use-translations'

export function useChatModeSelectorTranslations() {
  const { translate } = useTranslations()

  return computed(() => ({
    groupLabel: translate(TRANSLATION_KEYS.groupLabel),
    options: MODE_OPTIONS.map(({ value, translationKey }) => ({
      value,
      label: translate(translationKey),
    })),
  }))
}
