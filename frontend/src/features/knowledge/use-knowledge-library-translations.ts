import { computed, type Ref } from 'vue'

import { HEADER_TRANSLATION } from '@/features/header/header-config'
import type { KnowledgeDocumentRow } from '@/features/knowledge/knowledge-document-rows'
import type { WorkspaceDocument } from '@/features/workspace/workspace-types'
import { useTranslations } from '@/i18n/use-translations'
import type { MessageSchema } from '@/i18n/messages/schema'

const LIBRARY_TRANSLATION = {
  eyebrow: 'knowledge.eyebrow',
  passages: 'knowledge.passages',
  working: 'knowledge.working',
  ready: 'knowledge.ready',
  empty: 'knowledge.empty',
  status: {
    imported: 'knowledge.status.imported',
    processing: 'knowledge.status.processing',
    ready: 'knowledge.status.ready',
    error: 'knowledge.status.error',
  },
} as const

const ERROR_TRANSLATION: Readonly<Record<string, string>> = {
  INVALID_NAME: 'knowledge.errors.invalidName',
  UNSUPPORTED_FILE: 'knowledge.errors.unsupportedFile',
  EMPTY_FILE: 'knowledge.errors.emptyFile',
  BINARY_FILE: 'knowledge.errors.binaryFile',
  FILE_TOO_LARGE: 'knowledge.errors.fileTooLarge',
  DUPLICATE: 'knowledge.errors.duplicate',
  WORKSPACE_FULL: 'knowledge.errors.workspaceFull',
  INDEX_FULL: 'knowledge.errors.indexFull',
  READ_FAILED: 'knowledge.errors.readFailed',
  NOT_FOUND: 'knowledge.errors.notFound',
  BUSY: 'knowledge.errors.busy',
  UNKNOWN: 'knowledge.errors.unknown',
}

export function useKnowledgeLibraryTranslations() {
  const { translate } = useTranslations()

  return computed(() => ({
    text: (
      key: keyof MessageSchema['knowledge']['library'],
      values: Record<string, number | string> = {},
    ) => translate(`knowledge.library.${key}`, values),
    eyebrow: translate(LIBRARY_TRANSLATION.eyebrow),
    heading: translate(HEADER_TRANSLATION.knowledge),
    passages: (count: number) => translate(LIBRARY_TRANSLATION.passages, count),
    working: translate(LIBRARY_TRANSLATION.working),
    ready: translate(LIBRARY_TRANSLATION.ready),
    empty: translate(LIBRARY_TRANSLATION.empty),
    status: (status: WorkspaceDocument['status']) => translate(LIBRARY_TRANSLATION.status[status]),
    error: (code: string) => translate(ERROR_TRANSLATION[code] ?? 'knowledge.errors.unknown'),
  }))
}

export function useKnowledgeDocumentRowTranslations(document: Readonly<Ref<KnowledgeDocumentRow>>) {
  const { translate } = useTranslations()

  return computed(() => ({
    origin: translate(
      document.value.sample ? 'knowledge.library.sample' : 'knowledge.library.local',
    ),
    passages: translate(LIBRARY_TRANSLATION.passages, document.value.indexedPassages),
    status: translate(LIBRARY_TRANSLATION.status[document.value.status]),
  }))
}
