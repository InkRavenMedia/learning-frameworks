import { computed } from 'vue'

import { useTranslations } from '@/i18n/use-translations'

export function useWorkspaceRunTranslations() {
  const { translate } = useTranslations()

  return computed(() => ({
    eyebrow: translate('activity.eyebrow'),
    headingFirst: translate('activity.headingFirst'),
    headingSecond: translate('activity.headingSecond'),
    intro: translate('activity.intro'),
    exportActivity: translate('activity.exportActivity'),
    exportTitle: translate('activity.exportTitle'),
    exportDescription: translate('activity.exportDescription'),
    exportRecords: translate('activity.exportRecords'),
    activityExportFailed: translate('activity.activityExportFailed'),
    cancel: translate('activity.cancel'),
    filterOperation: translate('activity.filterOperation'),
    filterStatus: translate('activity.filterStatus'),
    allOperations: translate('activity.allOperations'),
    allStatuses: translate('activity.allStatuses'),
    visible: (count: number, limit: number) => translate('activity.visible', { count, limit }),
    started: translate('activity.started'),
    operationHeading: translate('activity.operationHeading'),
    type: translate('activity.type'),
    outcome: translate('activity.outcome'),
    runMeta: (id: string, count: number) => translate('activity.runMeta', { id, count }),
    emptyTitle: translate('activity.emptyTitle'),
    emptyDescription: translate('activity.emptyDescription'),
    start: translate('activity.start'),
    noMatches: translate('activity.noMatches'),
    noMatchesDescription: translate('activity.noMatchesDescription'),
    clearFilters: translate('activity.clearFilters'),
    notice: translate('activity.notice'),
    operations: {
      chat: translate('activity.operation.chat'),
      ingestion: translate('activity.operation.ingestion'),
      retrieval: translate('activity.operation.retrieval'),
      tool: translate('activity.operation.tool'),
    },
    close: translate('activity.close'),
    elapsed: (seconds: string) => translate('activity.elapsed', { seconds }),
    data: translate('activity.data'),
    noEvents: translate('activity.noEvents'),
    input: translate('activity.input'),
    output: translate('activity.output'),
    exportNote: translate('activity.exportNote'),
    exportFailed: translate('activity.exportFailed'),
    exportRun: translate('activity.exportRun'),
    statuses: {
      running: translate('activity.status.running'),
      awaiting_approval: translate('activity.status.awaiting_approval'),
      success: translate('activity.status.success'),
      failed: translate('activity.status.failed'),
      cancelled: translate('activity.status.cancelled'),
      rejected: translate('activity.status.rejected'),
    },
  }))
}
