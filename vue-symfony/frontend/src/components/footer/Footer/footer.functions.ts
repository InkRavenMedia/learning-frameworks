import { computed } from 'vue'

import { useTranslations } from '@/i18n/use-translations'

const FOOTER_TRANSLATION = {
  demo: 'footer.demo',
  tagline: 'footer.tagline',
  saved: 'footer.saved',
  session: 'footer.session',
  storageHint: 'footer.storageHint',
} as const

export function useFooterTranslations() {
  const { translate } = useTranslations()

  return computed(() => ({
    demo: translate(FOOTER_TRANSLATION.demo),
    tagline: translate(FOOTER_TRANSLATION.tagline),
  }))
}

export function useFooterStorageTranslations() {
  const { translate } = useTranslations()

  return computed(() => ({
    saved: translate(FOOTER_TRANSLATION.saved),
    session: translate(FOOTER_TRANSLATION.session),
    storageHint: translate(FOOTER_TRANSLATION.storageHint),
  }))
}
