import { computed } from 'vue'

import { TRANSLATION_KEYS } from '@/features/chat/context-sidebar-config'
import { useTranslations } from '@/i18n/use-translations'

export function useChatContextKnowledgeTranslations() {
  const { translate } = useTranslations()

  return computed(() => ({
    heading: translate(TRANSLATION_KEYS.knowledgeHeading),
    readyDocuments: translate(TRANSLATION_KEYS.readyDocuments),
    indexedChunks: translate(TRANSLATION_KEYS.indexedChunks),
    exploreLibrary: translate(TRANSLATION_KEYS.exploreLibrary),
  }))
}
