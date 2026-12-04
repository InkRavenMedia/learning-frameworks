import { HEADER_TRANSLATION } from '@/features/header/header-config'
import { useTranslations } from '@/i18n/use-translations'

export function useHeaderSettingsTranslations() {
  const { translate } = useTranslations()

  return {
    get preferences() {
      return translate(HEADER_TRANSLATION.preferences)
    },
    get localOnly() {
      return translate(HEADER_TRANSLATION.localOnly)
    },
    get workspace() {
      return translate(HEADER_TRANSLATION.workspace)
    },
    get workspaceSettings() {
      return translate(HEADER_TRANSLATION.workspaceSettings)
    },
    get language() {
      return translate(HEADER_TRANSLATION.language)
    },
    get darkMode() {
      return translate(HEADER_TRANSLATION.darkMode)
    },
    get switchToLight() {
      return translate(HEADER_TRANSLATION.switchToLight)
    },
    get switchToDark() {
      return translate(HEADER_TRANSLATION.switchToDark)
    },
  }
}
