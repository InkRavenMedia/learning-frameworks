<script setup lang="ts">
import { Info, Plus, Search } from '@lucide/vue'
import { computed, nextTick, onMounted, ref, useId } from 'vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import BaseDialog from '@/components/generic/BaseDialog/BaseDialog.vue'
import KnowledgeDocumentInspector from '@/components/knowledge/KnowledgeDocumentInspector/KnowledgeDocumentInspector.vue'
import KnowledgeDocumentList from '@/components/knowledge/KnowledgeDocumentList/KnowledgeDocumentList.vue'
import KnowledgeFlow from '@/components/knowledge/KnowledgeFlow/KnowledgeFlow.vue'
import KnowledgeImport from '@/components/knowledge/KnowledgeImport/KnowledgeImport.vue'
import KnowledgePasteDialog from '@/components/knowledge/KnowledgePasteDialog/KnowledgePasteDialog.vue'
import KnowledgeRetrieval from '@/components/knowledge/KnowledgeRetrieval/KnowledgeRetrieval.vue'
import { ButtonVariant } from '@/features/generic/button-config'
import {
  getKnowledgeDocumentRows,
  type KnowledgeDocumentRow,
} from '@/features/knowledge/knowledge-document-rows'
import { useKnowledgeImports } from '@/features/knowledge/use-knowledge-imports'
import { useKnowledgeLibraryTranslations } from '@/features/knowledge/use-knowledge-library-translations'
import type { WorkspaceChunkSettings } from '@/features/workspace/workspace-types'
import { useWorkspaceStore } from '@/stores/workspace'
import { fetchKnowledgeDocuments } from '@/features/knowledge/knowledge-api'

const apiDocuments = ref<KnowledgeDocumentRow[]>([])

onMounted(async () => {
  try {
    apiDocuments.value = await fetchKnowledgeDocuments()
  } catch (error) {
    console.error('Could not load documents from Symfony', error)
  }
})

const workspace = useWorkspaceStore()
const translations = useKnowledgeLibraryTranslations()
const { importing, importDocuments, replacement, resolveReplacement } =
  useKnowledgeImports(workspace)
const busy = computed(() => workspace.knowledgeBusy || importing.value)
const documents = computed(() => [
  ...apiDocuments.value,
  ...getKnowledgeDocumentRows(workspace.state),
])

type LibraryTab = 'documents' | 'retrieval'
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
  pasteError.value = ''
  const [outcome] = await importDocuments([input])
  if (!outcome) return
  if (typeof outcome.result === 'string') {
    if (outcome.result !== 'CANCELLED') pasteError.value = outcome.result
    return
  }

  pasteOpen.value = false
  tab.value = 'documents'
  feedback.value = 'imported'
  await nextTick()
  inspect(outcome.result.id)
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
</script>

<template>
  <section class="knowledge-view">
    <header class="knowledge-view__heading">
      <div>
        <p class="knowledge-view__eyebrow">
          <Plus aria-hidden="true" />
          {{ translations.eyebrow }}
        </p>
        <h1>{{ translations.headingFirst }}<br />{{ translations.headingSecond }}</h1>
        <p class="knowledge-view__intro">{{ translations.description }}</p>
      </div>

      <KnowledgeImport :busy="busy" @import="upload" @paste="openPaste" />
    </header>

    <div
      class="knowledge-view__tabs"
      role="tablist"
      :aria-label="translations.heading"
      @keydown="switchTab"
    >
      <BaseButton
        :id="`${tabId}-documents`"
        role="tab"
        :aria-controls="`${tabId}-document-panel`"
        :aria-selected="tab === 'documents'"
        :tabindex="tab === 'documents' ? 0 : -1"
        :action="() => (tab = 'documents')"
      >
        {{ translations.documents }}
        <span>{{ String(documents.length).padStart(2, '0') }}</span>
      </BaseButton>
      <BaseButton
        :id="`${tabId}-retrieval`"
        role="tab"
        :aria-controls="`${tabId}-retrieval-panel`"
        :aria-selected="tab === 'retrieval'"
        :tabindex="tab === 'retrieval' ? 0 : -1"
        :action="() => (tab = 'retrieval')"
      >
        <Search aria-hidden="true" />
        {{ translations.retrieval }}
      </BaseButton>
    </div>

    <p class="knowledge-view__feedback" role="status">
      {{ feedback === 'indexed' ? translations.ready : feedback ? translations[feedback] : '' }}
    </p>
    <ul v-if="importErrors.length" class="knowledge-view__errors" role="alert">
      <li v-for="(error, index) in importErrors" :key="index">
        {{ error.name }} · {{ translations.error(error.code) }}
      </li>
    </ul>

    <div
      v-show="tab === 'documents'"
      :id="`${tabId}-document-panel`"
      class="knowledge-view__library"
      role="tabpanel"
      :aria-labelledby="`${tabId}-documents`"
    >
      <div>
        <KnowledgeDocumentList :documents="documents" @inspect="inspect" />
        <KnowledgeImport :busy="busy" dropzone @import="upload" />
        <p class="knowledge-view__format-note">
          <Info aria-hidden="true" />
          {{ translations.formatNote }}
        </p>
      </div>
      <KnowledgeFlow />
    </div>

    <div
      v-show="tab === 'retrieval'"
      :id="`${tabId}-retrieval-panel`"
      role="tabpanel"
      :aria-labelledby="`${tabId}-retrieval`"
    >
      <KnowledgeRetrieval @inspect="inspect" />
    </div>

    <KnowledgePasteDialog
      v-if="pasteOpen"
      :busy="busy"
      :error="pasteError ? translations.error(pasteError) : ''"
      @save="saveNote"
      @close="pasteOpen = false"
    />

    <KnowledgeDocumentInspector
      v-if="selectedDocument"
      :key="selectedDocument.id"
      :document="selectedDocument"
      :indexed-chunks="indexedChunks"
      :preview-chunks="workspace.previewChunks"
      :busy="busy"
      :error="documentError ? translations.error(documentError) : ''"
      @index="indexDocument"
      @stop="workspace.stopKnowledgeOperation"
      @delete="deleteOpen = true"
      @close="selectedId = undefined"
    />

    <BaseDialog
      v-if="replacement"
      :title="translations.replaceTitle"
      :close-label="translations.cancel"
      @close="resolveReplacement(false)"
    >
      <p class="knowledge-view__confirmation">
        {{ translations.replaceNote(replacement.name) }}
      </p>
      <BaseButton :variant="ButtonVariant.Primary" :action="() => resolveReplacement(true)">
        {{ translations.replace }}
      </BaseButton>
    </BaseDialog>

    <BaseDialog
      v-if="deleteOpen && selectedDocument"
      :title="translations.deleteTitle"
      :close-label="translations.cancel"
      @close="deleteOpen = false"
    >
      <p class="knowledge-view__confirmation">{{ translations.deleteNote }}</p>
      <BaseButton :variant="ButtonVariant.Danger" :action="removeDocument">
        {{ translations.delete }}
      </BaseButton>
    </BaseDialog>
  </section>
</template>

<style scoped lang="scss" src="./KnowledgeView.scss"></style>
