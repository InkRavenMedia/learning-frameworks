import type { KnowledgeDocumentRow } from './knowledge-document-rows'

export async function fetchKnowledgeDocuments(): Promise<KnowledgeDocumentRow[]> {
  const response = await fetch('/api/documents')

  if (!response.ok) {
    throw new Error(`Could not load documents (${response.status})`)
  }

  const body: { documents: KnowledgeDocumentRow[] } = await response.json()
  return body.documents.map((document) => ({ ...document, readonly: true }))
}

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
