import type { WorkspaceRun } from '@/features/workspace/workspace-types'

export const ACTIVITY_OPERATIONS = [
  'chat',
  'ingestion',
  'retrieval',
  'tool',
] as const satisfies readonly WorkspaceRun['type'][]
export const ACTIVITY_OUTCOMES = [
  'success',
  'running',
  'awaiting_approval',
  'failed',
  'cancelled',
  'rejected',
] as const satisfies readonly WorkspaceRun['status'][]

export type ActivityOperationFilter = WorkspaceRun['type'] | 'all'
export type ActivityOutcomeFilter = WorkspaceRun['status'] | 'all'

export type ActivityRunRow = Pick<
  WorkspaceRun,
  'id' | 'title' | 'startedAt' | 'type' | 'status'
> & {
  eventCount: number
}

export function getActivityRunRows(
  runs: WorkspaceRun[],
  operation: ActivityOperationFilter,
  outcome: ActivityOutcomeFilter,
): ActivityRunRow[] {
  return runs
    .filter(
      (run) =>
        (operation === 'all' || run.type === operation) &&
        (outcome === 'all' || run.status === outcome),
    )
    .map(({ id, title, startedAt, type, status, events }) => ({
      id,
      title,
      startedAt,
      type,
      status,
      eventCount: events.length,
    }))
}
