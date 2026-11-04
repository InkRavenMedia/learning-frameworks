import type { SupportedLocale } from '@/i18n/locale'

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
