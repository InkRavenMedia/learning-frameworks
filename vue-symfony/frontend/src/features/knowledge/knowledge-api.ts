import type { KnowledgeDocumentRow } from './knowledge-document-rows'

export type KnowledgeDocumentDetail = KnowledgeDocumentRow & { text: string }

export async function createKnowledgeDocument(input: {
  name: string
  text: string
}): Promise<KnowledgeDocumentRow> {
  const response = await fetch('/api/documents', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })

  if (!response.ok) {
    throw new Error(`Could not save document (${response.status})`)
  }

  const body: { document: KnowledgeDocumentRow } = await response.json()
  return { ...body.document, readonly: true }
}

export async function fetchKnowledgeDocuments(): Promise<KnowledgeDocumentRow[]> {
  const response = await fetch('/api/documents')

  if (!response.ok) {
    throw new Error(`Could not load documents (${response.status})`)
  }

  const body: { documents: KnowledgeDocumentRow[] } = await response.json()
  return body.documents.map((document) => ({ ...document, readonly: true }))
}

export async function fetchKnowledgeDocument(
  id: string,
  signal: AbortSignal,
): Promise<KnowledgeDocumentDetail | undefined> {
  const response = await fetch(`/api/documents/${encodeURIComponent(id)}`, { signal })

  if (response.status === 404) return undefined
  if (!response.ok) {
    throw new Error(`Could not load document (${response.status})`)
  }

  const body: { document: { metadata: KnowledgeDocumentRow; text: string } } = await response.json()

  return { ...body.document.metadata, text: body.document.text }
}
