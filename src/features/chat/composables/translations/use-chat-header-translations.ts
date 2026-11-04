import { computed } from 'vue'
import type { Ref } from 'vue'

import { TRANSLATION_KEYS } from '@/features/chat/header-config'
import { useTranslations } from '@/i18n/use-translations'

export function useChatHeaderTranslations(modelLabel: Readonly<Ref<string | undefined>>) {
  const { translate } = useTranslations()

  return computed(() => ({
    conversationLabel: translate(TRANSLATION_KEYS.conversationLabel),
    modelLabel: modelLabel.value ?? translate(TRANSLATION_KEYS.defaultModelLabel),
  }))
}
