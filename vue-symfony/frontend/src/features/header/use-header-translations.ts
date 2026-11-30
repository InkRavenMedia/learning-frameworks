import { computed } from 'vue'

import { displayName } from '@/package.json'
import { HEADER_TRANSLATION } from './header-config'
import { useTranslations } from '@/i18n/use-translations'

export function useHeaderTranslations() {
  const { translate } = useTranslations()

  return computed(() => ({
    home: translate(HEADER_TRANSLATION.home, { appName: displayName }),
    openMenu: translate(HEADER_TRANSLATION.openMenu),
    mobileMenu: translate(HEADER_TRANSLATION.mobileMenu),
    closeMenu: translate(HEADER_TRANSLATION.closeMenu),
  }))
}
