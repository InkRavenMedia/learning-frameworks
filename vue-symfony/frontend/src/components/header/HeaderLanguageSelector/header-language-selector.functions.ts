import { computed } from 'vue'

import { HEADER_TRANSLATION, LANGUAGE_TRANSLATION } from '@/features/header/header-config'
import { SUPPORTED_LOCALES } from '@/i18n/locale'
import { useTranslations } from '@/i18n/use-translations'

export function useHeaderLanguageSelector() {
  const { translate, locale, setLocale } = useTranslations()
  const selectedLocale = computed({
    get: () => locale.value,
    set: setLocale,
  })
  const translations = computed(() => ({
    label: translate(HEADER_TRANSLATION.language),
    options: SUPPORTED_LOCALES.map((value) => ({
      value,
      label: translate(LANGUAGE_TRANSLATION[value]),
      lang: value,
    })),
  }))

  return { selectedLocale, translations }
}
