import { computed } from 'vue'

import { TRANSLATION_KEYS } from '@/features/chat/messages-config'
import { useTranslations } from '@/i18n/use-translations'

export function useChatMessagesWelcomeTranslations() {
  const { translate } = useTranslations()

  return computed(() => ({
    heading: translate(TRANSLATION_KEYS.welcomeHeading),
    headingEmphasis: translate(TRANSLATION_KEYS.welcomeHeadingEmphasis),
    figureLabel: translate(TRANSLATION_KEYS.welcomeFigureLabel),
    introduction: translate(TRANSLATION_KEYS.welcomeIntroduction),
    capabilities: translate(TRANSLATION_KEYS.welcomeCapabilities),
    conclusion: translate(TRANSLATION_KEYS.welcomeConclusion),
  }))
}
