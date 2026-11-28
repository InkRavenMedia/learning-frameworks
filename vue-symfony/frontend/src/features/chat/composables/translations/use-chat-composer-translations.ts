import { computed } from 'vue'
import type { Ref } from 'vue'

import { PLACEHOLDER_KEYS, TRANSLATION_KEYS } from '@/features/chat/composer-config'
import { useTranslations } from '@/i18n/use-translations'
import type { ChatMode } from '@/types/chat'

export function useChatComposerTranslations(mode: Readonly<Ref<ChatMode>>) {
  const { translate } = useTranslations()

  return computed(() => ({
    composerLabel: translate(TRANSLATION_KEYS.formLabel),
    messageLabel: translate(TRANSLATION_KEYS.messageLabel),
    placeholder: translate(PLACEHOLDER_KEYS[mode.value]),
    keyboardHint: translate(TRANSLATION_KEYS.keyboardHint),
    sendButtonLabel: translate(TRANSLATION_KEYS.sendButtonLabel),
    modelDisclaimer: translate(TRANSLATION_KEYS.disclaimer.model),
    privacyDisclaimer: translate(TRANSLATION_KEYS.disclaimer.privacy),
  }))
}
