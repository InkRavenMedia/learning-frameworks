import type { KnowledgeDocumentRow } from './knowledge-document-rows'

export async function fetchKnowledgeDocuments(): Promise<KnowledgeDocumentRow[]> {
  const response = await fetch('/api/documents')

  if (!response.ok) {
    throw new Error(`Could not load documents (${response.status})`)
  }

  const body: { documents: KnowledgeDocumentRow[] } = await response.json()
  return body.documents.map((document) => ({ ...document, readonly: true }))
}
