import { createI18n } from 'vue-i18n'

import de from './messages/de'
import en from './messages/en'
import {
  applyDocumentLocale,
  FALLBACK_LOCALE,
  resolveInitialLocale,
  type SupportedLocale,
} from './locale'
import type { MessageSchema } from './messages/schema'

const initialLocale = resolveInitialLocale()

const i18n = createI18n<[MessageSchema], SupportedLocale, false>({
  legacy: false,
  locale: initialLocale,
  fallbackLocale: FALLBACK_LOCALE,
  messages: { en, de },
})

applyDocumentLocale(initialLocale)

export default i18n
