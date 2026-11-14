import { useTranslations } from '@/i18n/use-translations'
import type { MessageSchema } from '@/i18n/messages/schema'
import type { WorkspaceRun } from './workspace-types'

export function useWorkspaceRunTranslations() {
  const { translate, locale } = useTranslations()

  function text(
    key: Exclude<keyof MessageSchema['activity'], 'status' | 'operation'>,
    values: Record<string, string | number> = {},
  ) {
    return translate(`activity.${key}`, values)
  }

  const status = (value: WorkspaceRun['status']) => translate(`activity.status.${value}`)
  const operation = (value: WorkspaceRun['type']) => translate(`activity.operation.${value}`)

  return { text, status, operation, locale }
}
