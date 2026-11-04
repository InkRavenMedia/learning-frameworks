import { computed } from 'vue'

import { TRANSLATION_KEYS } from '@/features/chat/conversation-sidebar-config'
import { useTranslations } from '@/i18n/use-translations'

export function useChatConversationSidebarNoteTranslations() {
  const { translate } = useTranslations()

  return computed(() => ({
    eyebrow: translate(TRANSLATION_KEYS.noteEyebrow),
    description: translate(TRANSLATION_KEYS.noteDescription),
    workspaceAndBackups: translate(TRANSLATION_KEYS.workspaceAndBackups),
  }))
}
