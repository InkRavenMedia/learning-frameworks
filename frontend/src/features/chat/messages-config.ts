export const EVENTS = {
  selectSource: 'selectSource',
} as const

export const TRANSLATION_KEYS = {
  sectionLabel: 'chat.messages.sectionLabel',
  welcomeHeading: 'chat.messages.welcome.heading.primary',
  welcomeHeadingEmphasis: 'chat.messages.welcome.heading.emphasis',
  welcomeFigureLabel: 'chat.messages.welcome.figureLabel',
  welcomeIntroduction: 'chat.messages.welcome.description.introduction',
  welcomeCapabilities: 'chat.messages.welcome.description.capabilities',
  welcomeConclusion: 'chat.messages.welcome.description.conclusion',
} as const

export const MESSAGE_TRANSLATION_KEYS = {
  assistantAuthorLabel: 'chat.messages.message.assistantAuthorLabel',
  userAuthorLabel: 'chat.messages.message.userAuthorLabel',
  demoLabel: 'chat.messages.message.demoLabel',
  sourcesLabel: 'chat.messages.message.sourcesLabel',
  sourceReference: 'chat.messages.message.sourceReference',
} as const

export const MESSAGE_STATUS_TRANSLATION_KEYS = {
  pending: 'chat.messages.message.statuses.pending',
  cancelled: 'chat.messages.message.statuses.cancelled',
  failed: 'chat.messages.message.statuses.failed',
  rejected: 'chat.messages.message.statuses.rejected',
} as const
