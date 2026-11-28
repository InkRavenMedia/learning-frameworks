import { computed } from 'vue'
import type { Ref } from 'vue'

import { MODE_TRANSLATION_KEYS, TRANSLATION_KEYS } from '@/features/chat/context-sidebar-config'
import { useTranslations } from '@/i18n/use-translations'
import type { ChatMode } from '@/types/chat'

export function useChatContextNoticeTranslations(mode: Readonly<Ref<ChatMode>>) {
  const { translate } = useTranslations()

  return computed(() => ({
    title: translate(TRANSLATION_KEYS.noticeTitle),
    notice: translate(MODE_TRANSLATION_KEYS[mode.value].notice),
  }))
}
