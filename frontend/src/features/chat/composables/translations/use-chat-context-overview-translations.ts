import { computed } from 'vue'
import type { Ref } from 'vue'

import { MODE_TRANSLATION_KEYS, TRANSLATION_KEYS } from '@/features/chat/context-sidebar-config'
import { useTranslations } from '@/i18n/use-translations'
import type { ChatMode } from '@/types/chat'

export function useChatContextOverviewTranslations(mode: Readonly<Ref<ChatMode>>) {
  const { translate } = useTranslations()

  return computed(() => {
    const modeKeys = MODE_TRANSLATION_KEYS[mode.value]

    return {
      eyebrow: translate(TRANSLATION_KEYS.eyebrow),
      headingLines: translate(modeKeys.heading).split('\n'),
      description: translate(modeKeys.description),
      steps: modeKeys.steps.map((step) => ({
        id: step.id,
        title: translate(step.title),
        description: translate(step.description),
      })),
    }
  })
}
