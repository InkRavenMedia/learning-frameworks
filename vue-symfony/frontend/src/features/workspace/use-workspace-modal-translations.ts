import { computed } from 'vue'

import { useTranslations } from '@/i18n/use-translations'

import { WORKSPACE_TRANSLATION } from './workspace-config'

export function useWorkspaceModalTranslations() {
  const { translate } = useTranslations()

  return computed(() => ({
    eyebrow: translate(WORKSPACE_TRANSLATION.eyebrow),
    title: translate(WORKSPACE_TRANSLATION.title),
    close: translate(WORKSPACE_TRANSLATION.close),
    footer: translate(WORKSPACE_TRANSLATION.footer),
    done: translate(WORKSPACE_TRANSLATION.done),
    savedHeading: translate(WORKSPACE_TRANSLATION.savedHeading),
    sessionHeading: translate(WORKSPACE_TRANSLATION.sessionHeading),
    description: translate(WORKSPACE_TRANSLATION.description),
    export: translate(WORKSPACE_TRANSLATION.export),
    import: translate(WORKSPACE_TRANSLATION.import),
    backupNotice: translate(WORKSPACE_TRANSLATION.backupNotice),
    demoHeading: translate(WORKSPACE_TRANSLATION.demoHeading),
    demoDescription: translate(WORKSPACE_TRANSLATION.demoDescription),
    slow: translate(WORKSPACE_TRANSLATION.slow),
    noResults: translate(WORKSPACE_TRANSLATION.noResults),
    failNext: translate(WORKSPACE_TRANSLATION.failNext),
    failureNone: translate(WORKSPACE_TRANSLATION.failureNone),
    failureIngestion: translate(WORKSPACE_TRANSLATION.failureIngestion),
    failureChat: translate(WORKSPACE_TRANSLATION.failureChat),
    failureTool: translate(WORKSPACE_TRANSLATION.failureTool),
    failureHelp: translate(WORKSPACE_TRANSLATION.failureHelp),
    resetHeading: translate(WORKSPACE_TRANSLATION.resetHeading),
    resetDescription: translate(WORKSPACE_TRANSLATION.resetDescription),
    reset: translate(WORKSPACE_TRANSLATION.reset),
    restoreHeading: translate(WORKSPACE_TRANSLATION.restoreHeading),
    resetConfirmHeading: translate(WORKSPACE_TRANSLATION.resetConfirmHeading),
    replaceWarning: translate(WORKSPACE_TRANSLATION.replaceWarning),
    restore: translate(WORKSPACE_TRANSLATION.restore),
    cancel: translate(WORKSPACE_TRANSLATION.cancel),
    exported: translate(WORKSPACE_TRANSLATION.exported),
    restored: translate(WORKSPACE_TRANSLATION.restored),
    resetDone: translate(WORKSPACE_TRANSLATION.resetDone),
    operationFailed: translate(WORKSPACE_TRANSLATION.operationFailed),
  }))
}
