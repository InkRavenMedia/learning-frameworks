import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, useId } from 'vue'

import type { WorkspaceChunkSettings } from '@/features/workspace/workspace-types'
import type { WorkspaceStore } from '@/stores/workspace'

import { getKnowledgeDocumentRows, type KnowledgeDocumentRow } from './knowledge-document-rows'
import { useKnowledgeImports } from './use-knowledge-imports'
import {
  createKnowledgeDocument,
  fetchKnowledgeDocuments,
  fetchKnowledgeDocument,
  type KnowledgeDocumentDetail,
} from './knowledge-api'

export type LibraryTab = 'documents' | 'retrieval'

export function useKnowledgeViewActions(workspace: WorkspaceStore) {
  const apiDocuments = ref<KnowledgeDocumentRow[]>([])
  const apiBusy = ref(true)
  const { importing, importDocuments, replacement, resolveReplacement } =
    useKnowledgeImports(workspace)
  const busy = computed(() => workspace.knowledgeBusy || importing.value || apiBusy.value)
  const documents = computed(() => [
    ...apiDocuments.value,
    ...getKnowledgeDocumentRows(workspace.state),
  ])

  const tab = ref<LibraryTab>('documents')
  const tabId = useId()
  const selectedId = ref<string>()
  const selectedSavedDocument = shallowRef<KnowledgeDocumentDetail>()
  const detailRequest = shallowRef<AbortController>()
  const loadingDocument = computed(() => detailRequest.value !== undefined)
  const openError = ref('')

  const selectedDocument = computed(() => {
    if (selectedSavedDocument.value) return selectedSavedDocument.value
    const document = workspace.state.documents.find(({ id }) => id === selectedId.value)
    return document && { ...document }
  })
  const indexedChunks = computed(() =>
    workspace.state.chunks.filter(({ documentId }) => documentId === selectedId.value),
  )

  const pasteOpen = ref(false)
  const pasteError = ref('')
  const importErrors = ref<{ name: string; code: string }[]>([])
  const documentError = ref('')
  const deleteOpen = ref(false)
  const feedback = ref<'imported' | 'indexed' | 'removed' | 'stopped'>()

  onMounted(async () => {
    try {
      apiDocuments.value = await fetchKnowledgeDocuments()
    } catch (error) {
      console.error('Could not load documents from Symfony', error)
    } finally {
      apiBusy.value = false
    }
  })

  function inspect(id: string) {
    closeInspector()
    selectedId.value = id
  }

  function closeInspector() {
    detailRequest.value?.abort()
    detailRequest.value = undefined
    selectedId.value = undefined
    selectedSavedDocument.value = undefined
    documentError.value = ''
    deleteOpen.value = false
    openError.value = ''
  }

  function openPaste() {
    pasteError.value = ''
    pasteOpen.value = true
  }

  async function inspectRow(row: KnowledgeDocumentRow) {
    if (!row.readonly) {
      inspect(row.id)
      return
    }

    closeInspector()
    const request = new AbortController()
    detailRequest.value = request

    try {
      const detail = await fetchKnowledgeDocument(row.id, request.signal)
      if (request.signal.aborted) return

      if (detail) selectedSavedDocument.value = detail
      else openError.value = 'NOT_FOUND'
    } catch {
      if (!request.signal.aborted) openError.value = 'OPEN_FAILED'
    } finally {
      if (detailRequest.value === request) detailRequest.value = undefined
    }
  }

  onBeforeUnmount(() => detailRequest.value?.abort())

  async function upload(files: File[]) {
    importErrors.value = []
    feedback.value = undefined
    const outcomes = await importDocuments(files)
    for (const { name, result } of outcomes) {
      if (typeof result === 'string') {
        if (result !== 'CANCELLED') importErrors.value.push({ name, code: result })
      } else {
        tab.value = 'documents'
        feedback.value = 'imported'
        inspect(result.id)
      }
    }
  }

  async function saveNote(input: { name: string; text: string }) {
    if (busy.value) return

    pasteError.value = ''
    apiBusy.value = true

    try {
      const savedDocument = await createKnowledgeDocument(input)
      apiDocuments.value.push(savedDocument)
      pasteOpen.value = false
      tab.value = 'documents'
      feedback.value = undefined
    } catch {
      pasteError.value = 'UNKNOWN'
    } finally {
      apiBusy.value = false
    }
  }

  async function indexDocument(settings: WorkspaceChunkSettings) {
    if (!selectedId.value) return

    documentError.value = ''
    const error = await workspace.indexDocument(selectedId.value, settings)
    if (!error) feedback.value = 'indexed'
    else if (error === 'CANCELLED') feedback.value = 'stopped'
    else documentError.value = error
  }

  async function removeDocument() {
    const id = selectedId.value
    if (!id) return

    deleteOpen.value = false
    await nextTick()
    const error = await workspace.deleteDocument(id)
    if (error) {
      documentError.value = error
      return
    }

    selectedId.value = undefined
    feedback.value = 'removed'
    await nextTick()
    document.getElementById(`${tabId}-documents`)?.focus()
  }

  return {
    busy,
    documents,
    tab,
    tabId,
    selectedDocument,
    selectedSavedDocument,
    loadingDocument,
    openError,
    inspectRow,
    closeInspector,
    indexedChunks,
    pasteOpen,
    pasteError,
    importErrors,
    documentError,
    deleteOpen,
    feedback,
    replacement,
    resolveReplacement,
    inspect,
    openPaste,
    upload,
    saveNote,
    indexDocument,
    removeDocument,
  }
}
