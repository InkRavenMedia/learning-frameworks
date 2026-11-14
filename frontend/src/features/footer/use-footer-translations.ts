import { computed } from 'vue'

import { FOOTER_TRANSLATION } from './footer-config'
import { useTranslations } from '@/i18n/use-translations'

export function useFooterTranslations() {
  const { translate } = useTranslations()

  return computed(() => ({
    demo: translate(FOOTER_TRANSLATION.demo),
    tagline: translate(FOOTER_TRANSLATION.tagline),
    saved: translate(FOOTER_TRANSLATION.saved),
    session: translate(FOOTER_TRANSLATION.session),
    storageHint: translate(FOOTER_TRANSLATION.storageHint),
  }))
}
