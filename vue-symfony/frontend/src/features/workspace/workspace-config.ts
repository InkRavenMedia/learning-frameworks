export const MAX_CONVERSATIONS = 200
export const MAX_CONVERSATION_TITLE_LENGTH = 200
export const MAX_CONVERSATION_MESSAGES = 1000
export const DEFAULT_CONVERSATION_TITLE = 'New exploration'
export const MAX_TOOL_ARGUMENT_TEXT_LENGTH = 25000
export const MAX_ACTIVITY_RUNS = 100

export const WORKSPACE_STORAGE_STATUS = {
  Saved: 'saved',
  Session: 'session',
} as const

export type WorkspaceStorageStatus =
  (typeof WORKSPACE_STORAGE_STATUS)[keyof typeof WORKSPACE_STORAGE_STATUS]

export const WORKSPACE_TRANSLATION = {
  eyebrow: 'header.workspaceDialog.eyebrow',
  title: 'header.workspaceDialog.title',
  close: 'header.workspaceDialog.close',
  footer: 'header.workspaceDialog.footer',
  done: 'header.workspaceDialog.done',
  savedHeading: 'header.workspaceDialog.savedHeading',
  sessionHeading: 'header.workspaceDialog.sessionHeading',
  description: 'header.workspaceDialog.description',
  export: 'header.workspaceDialog.export',
  import: 'header.workspaceDialog.import',
  backupNotice: 'header.workspaceDialog.backupNotice',
  demoHeading: 'header.workspaceDialog.demoHeading',
  demoDescription: 'header.workspaceDialog.demoDescription',
  slow: 'header.workspaceDialog.slow',
  noResults: 'header.workspaceDialog.noResults',
  failNext: 'header.workspaceDialog.failNext',
  failureNone: 'header.workspaceDialog.failureNone',
  failureIngestion: 'header.workspaceDialog.failureIngestion',
  failureChat: 'header.workspaceDialog.failureChat',
  failureTool: 'header.workspaceDialog.failureTool',
  failureHelp: 'header.workspaceDialog.failureHelp',
  resetHeading: 'header.workspaceDialog.resetHeading',
  resetDescription: 'header.workspaceDialog.resetDescription',
  reset: 'header.workspaceDialog.reset',
  restoreHeading: 'header.workspaceDialog.restoreHeading',
  resetConfirmHeading: 'header.workspaceDialog.resetConfirmHeading',
  replaceWarning: 'header.workspaceDialog.replaceWarning',
  restore: 'header.workspaceDialog.restore',
  cancel: 'header.workspaceDialog.cancel',
  exported: 'header.workspaceDialog.exported',
  restored: 'header.workspaceDialog.restored',
  resetDone: 'header.workspaceDialog.resetDone',
  operationFailed: 'header.workspaceDialog.operationFailed',
} as const
