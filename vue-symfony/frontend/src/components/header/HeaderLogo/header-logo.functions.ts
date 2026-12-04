import { computed } from 'vue'

import { HEADER_TRANSLATION } from '@/features/header/header-config'
import { useTranslations } from '@/i18n/use-translations'
import { displayName } from '@/package.json'

export function useHeaderLogoTranslations() {
  const { translate } = useTranslations()

  return computed(() => ({
    home: translate(HEADER_TRANSLATION.home, { appName: displayName }),
  }))
}
