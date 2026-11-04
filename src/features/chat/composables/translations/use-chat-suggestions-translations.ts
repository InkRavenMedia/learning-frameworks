import { computed } from 'vue'
import type { Ref } from 'vue'

import { SUGGESTION_KEYS, TRANSLATION_KEYS } from '@/features/chat/suggestion-config'
import { useTranslations } from '@/i18n/use-translations'
import type { ChatMode } from '@/types/chat'

export function useChatSuggestionsTranslations(mode: Readonly<Ref<ChatMode>>) {
  const { translate } = useTranslations()

  return computed(() => {
    const suggestions = SUGGESTION_KEYS[mode.value].map((translationKey) => ({
      translationKey,
      question: translate(translationKey),
    }))

    return {
      groupLabel: translate(TRANSLATION_KEYS.groupLabel),
      suggestions,
    }
  })
}
