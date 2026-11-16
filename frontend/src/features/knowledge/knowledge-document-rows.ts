import type { WorkspaceDocument, WorkspaceState } from '@/features/workspace/workspace-types'

export type KnowledgeDocumentRow = Pick<
  WorkspaceDocument,
  'id' | 'name' | 'type' | 'status' | 'size' | 'createdAt' | 'sample'
> & { indexedPassages: number; readonly?: boolean }

export function getKnowledgeDocumentRows(state: WorkspaceState): KnowledgeDocumentRow[] {
  const counts = new Map<string, number>()
  for (const { documentId } of state.chunks) {
    counts.set(documentId, (counts.get(documentId) ?? 0) + 1)
  }

  return state.documents.map(({ id, name, type, status, size, createdAt, sample }) => ({
    id,
    name,
    type,
    status,
    size,
    createdAt,
    sample,
    indexedPassages: counts.get(id) ?? 0,
  }))
}

export function formatKnowledgeSize(bytes: number, locale: string) {
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 })
  return bytes < 1024 ? `${number.format(bytes)} B` : `${number.format(bytes / 1024)} KB`
}
