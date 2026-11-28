export const PAGE_SECTION_TRANSLATION = {
  conversation: 'pageHeader.conversation',
  workspace: 'pageHeader.workspace',
  toolWorkbench: 'pageHeader.toolWorkbench',
} as const

export type PageSectionTranslationKey =
  (typeof PAGE_SECTION_TRANSLATION)[keyof typeof PAGE_SECTION_TRANSLATION]
