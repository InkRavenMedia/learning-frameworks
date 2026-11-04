import { useI18n } from 'vue-i18n'

import { applyDocumentLocale, persistLocale, type SupportedLocale } from './locale'
import type { MessageSchema } from './messages/schema'

export function useTranslations() {
  const { t: translate, locale } = useI18n<{ message: MessageSchema }, SupportedLocale>({
    useScope: 'global',
  })

  function setLocale(value: SupportedLocale): void {
    locale.value = value
    persistLocale(value)
    applyDocumentLocale(value)
  }

  return { translate, locale, setLocale }
}
