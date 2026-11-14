import { computed } from 'vue'

import { HEADER_TRANSLATION } from './header-config'
import { useTranslations } from '@/i18n/use-translations'

export function useHeaderSettingsTranslations() {
  const { translate } = useTranslations()

  return computed(() => ({
    preferences: translate(HEADER_TRANSLATION.preferences),
    localOnly: translate(HEADER_TRANSLATION.localOnly),
    workspace: translate(HEADER_TRANSLATION.workspace),
    workspaceSettings: translate(HEADER_TRANSLATION.workspaceSettings),
    language: translate(HEADER_TRANSLATION.language),
    darkMode: translate(HEADER_TRANSLATION.darkMode),
    switchToLight: translate(HEADER_TRANSLATION.switchToLight),
    switchToDark: translate(HEADER_TRANSLATION.switchToDark),
  }))
}
