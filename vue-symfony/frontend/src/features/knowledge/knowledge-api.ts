import { fetchJson, HttpResponseError, isJsonObject } from '@/api/json/fetch'
import { JSON_HEADERS } from '@/api/json/headers'

import type { KnowledgeDocumentRow } from './knowledge-document-rows'

export type KnowledgeDocumentDetail = KnowledgeDocumentRow & { text: string }

function isKnowledgeDocumentRow(value: unknown): value is KnowledgeDocumentRow {
  return (
    isJsonObject(value) &&
    typeof value.id === 'string' &&
    typeof value.name === 'string' &&
    (value.type === 'txt' || value.type === 'md') &&
    (value.status === 'imported' ||
      value.status === 'processing' ||
      value.status === 'ready' ||
      value.status === 'error') &&
    typeof value.size === 'number' &&
    Number.isInteger(value.size) &&
    value.size >= 0 &&
    typeof value.createdAt === 'string' &&
    Number.isFinite(Date.parse(value.createdAt)) &&
    typeof value.indexedPassages === 'number' &&
    Number.isInteger(value.indexedPassages) &&
    value.indexedPassages >= 0
  )
}

export async function createKnowledgeDocument(input: {
  name: string
  text: string
}): Promise<KnowledgeDocumentRow> {
  const body = await fetchJson('/api/documents', {
    method: 'POST',
    headers: JSON_HEADERS.contentType,
    body: JSON.stringify(input),
  })

  if (!isJsonObject(body) || !isKnowledgeDocumentRow(body.document)) {
    throw new Error('Invalid document response')
  }

  return { ...body.document, readonly: true }
}

export async function fetchKnowledgeDocuments(): Promise<KnowledgeDocumentRow[]> {
  const body = await fetchJson('/api/documents')

  if (
    !isJsonObject(body) ||
    !Array.isArray(body.documents) ||
    !body.documents.every(isKnowledgeDocumentRow)
  ) {
    throw new Error('Invalid documents response')
  }

  return body.documents.map((document) => ({ ...document, readonly: true }))
}

export async function fetchKnowledgeDocument(
  id: string,
  signal: AbortSignal,
): Promise<KnowledgeDocumentDetail | undefined> {
  try {
    const body = await fetchJson(`/api/documents/${encodeURIComponent(id)}`, { signal })

    if (
      !isJsonObject(body) ||
      !isJsonObject(body.document) ||
      !isKnowledgeDocumentRow(body.document.metadata) ||
      typeof body.document.text !== 'string'
    ) {
      throw new Error('Invalid document detail response')
    }

    return { ...body.document.metadata, text: body.document.text }
  } catch (error) {
    if (error instanceof HttpResponseError && error.status === 404) return undefined
    throw error
  }
}
