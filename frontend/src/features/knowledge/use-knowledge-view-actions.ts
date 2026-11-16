import { computed, nextTick, onMounted, ref, useId } from 'vue'

import type { WorkspaceChunkSettings } from '@/features/workspace/workspace-types'
import type { WorkspaceStore } from '@/stores/workspace'

import { createKnowledgeDocument, fetchKnowledgeDocuments } from './knowledge-api'
import { getKnowledgeDocumentRows, type KnowledgeDocumentRow } from './knowledge-document-rows'
import { useKnowledgeImports } from './use-knowledge-imports'

type LibraryTab = 'documents' | 'retrieval'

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
  const selectedDocument = computed(() => {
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

  async function switchTab(event: KeyboardEvent) {
    if (event.key === 'Home') tab.value = 'documents'
    else if (event.key === 'End') tab.value = 'retrieval'
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      tab.value = tab.value === 'documents' ? 'retrieval' : 'documents'
    } else return

    event.preventDefault()
    await nextTick()
    document.getElementById(`${tabId}-${tab.value}`)?.focus()
  }

  function inspect(id: string) {
    documentError.value = ''
    selectedId.value = id
  }

  function openPaste() {
    pasteError.value = ''
    pasteOpen.value = true
  }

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
    selectedId,
    selectedDocument,
    indexedChunks,
    pasteOpen,
    pasteError,
    importErrors,
    documentError,
    deleteOpen,
    feedback,
    replacement,
    resolveReplacement,
    switchTab,
    inspect,
    openPaste,
    upload,
    saveNote,
    indexDocument,
    removeDocument,
  }
}
