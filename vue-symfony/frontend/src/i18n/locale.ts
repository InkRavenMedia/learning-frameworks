export const SUPPORTED_LOCALES = ['en', 'de'] as const

export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number]

export const DEFAULT_LOCALE: SupportedLocale = 'en'
export const FALLBACK_LOCALE: SupportedLocale = 'en'

const STORAGE_KEY = 'ai-lab.locale'

export function isSupportedLocale(value: string | null): value is SupportedLocale {
  return SUPPORTED_LOCALES.some((locale) => locale === value)
}

export function resolveInitialLocale(): SupportedLocale {
  if (typeof window === 'undefined') {
    return DEFAULT_LOCALE
  }

  try {
    const storedLocale = window.localStorage.getItem(STORAGE_KEY)

    if (isSupportedLocale(storedLocale)) {
      return storedLocale
    }
  } catch {
    // Browser storage can be unavailable; the browser locale remains a safe fallback.
  }

  const browserLocale = window.navigator.language.split('-')[0] ?? null

  return isSupportedLocale(browserLocale) ? browserLocale : DEFAULT_LOCALE
}

export function persistLocale(locale: SupportedLocale): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, locale)
  } catch {
    // Locale switching should continue to work when browser storage is unavailable.
  }
}

export function applyDocumentLocale(locale: SupportedLocale): void {
  document.documentElement.lang = locale
}
