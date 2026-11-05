import type { SupportedLocale } from '@/i18n/locale'

export const MOBILE_MENU_ID = 'mobile-menu'

export const NAVIGATION_ORIENTATION = {
  horizontal: 'horizontal',
  vertical: 'vertical',
} as const

export type NavigationOrientation =
  (typeof NAVIGATION_ORIENTATION)[keyof typeof NAVIGATION_ORIENTATION]

export const HEADER_EVENTS = {
  navigate: 'navigate',
  openMobileMenu: 'open-mobile-menu',
  openWorkspaceSettings: 'open-workspace-settings',
} as const

export const HEADER_TRANSLATION = {
  home: 'header.home',
  localOnly: 'header.localOnly',
  chat: 'header.chat',
  knowledge: 'header.knowledge',
  mcpTools: 'header.mcpTools',
  activity: 'header.activity',
  workspaceSettings: 'header.workspaceSettings',
  language: 'header.language',
  english: 'header.english',
  german: 'header.german',
  darkMode: 'header.darkMode',
  switchToDark: 'header.switchToDark',
  switchToLight: 'header.switchToLight',
  openMenu: 'header.openMenu',
  closeMenu: 'header.closeMenu',
  mobileMenu: 'header.mobileMenu',
  mainNavigation: 'header.mainNavigation',
  preferences: 'header.preferences',
  workspace: 'header.workspace',
} as const

export type HeaderTranslationKey = (typeof HEADER_TRANSLATION)[keyof typeof HEADER_TRANSLATION]

export const LANGUAGE_TRANSLATION = {
  en: HEADER_TRANSLATION.english,
  de: HEADER_TRANSLATION.german,
} as const satisfies Record<SupportedLocale, HeaderTranslationKey>

export interface NavigationRouteMetadata {
  translationKey: HeaderTranslationKey
  order: number
}

function isHeaderTranslationKey(value: unknown): value is HeaderTranslationKey {
  return Object.values(HEADER_TRANSLATION).some((translationKey) => {
    return translationKey === value
  })
}

export function isNavigationRouteMetadata(value: unknown): value is NavigationRouteMetadata {
  return (
    typeof value === 'object' &&
    value !== null &&
    'translationKey' in value &&
    isHeaderTranslationKey(value.translationKey) &&
    'order' in value &&
    typeof value.order === 'number'
  )
}
