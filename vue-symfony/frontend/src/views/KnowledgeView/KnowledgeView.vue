<script setup lang="ts">
import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import BaseDialog from '@/components/generic/BaseDialog/BaseDialog.vue'
import KnowledgeDocumentInspector from '@/components/knowledge/KnowledgeDocumentInspector/KnowledgeDocumentInspector.vue'
import KnowledgeDocumentsPanel from '@/components/knowledge/KnowledgeDocumentsPanel/KnowledgeDocumentsPanel.vue'
import KnowledgeImport from '@/components/knowledge/KnowledgeImport/KnowledgeImport.vue'
import KnowledgePasteDialog from '@/components/knowledge/KnowledgePasteDialog/KnowledgePasteDialog.vue'
import KnowledgeRetrieval from '@/components/knowledge/KnowledgeRetrieval/KnowledgeRetrieval.vue'
import KnowledgeTabs from '@/components/knowledge/KnowledgeTabs/KnowledgeTabs.vue'
import PageHeader from '@/components/layout/PageHeader/PageHeader.vue'
import { ButtonVariant } from '@/components/generic/BaseButton/button-config'
import { useKnowledgeLibraryTranslations } from '@/features/knowledge/use-knowledge-library-translations'
import { useKnowledgeViewActions } from '@/features/knowledge/use-knowledge-view-actions'
import { useWorkspaceStore } from '@/stores/workspace'

const workspace = useWorkspaceStore()
const translations = useKnowledgeLibraryTranslations()
const {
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
} = useKnowledgeViewActions(workspace)
</script>

<template>
  <section class="knowledge-view">
    <PageHeader
      :title="translations.headingFirst"
      :second-line="translations.headingSecond"
      :description="translations.description"
    >
      <template #trailing>
        <KnowledgeImport :busy="busy" @import="upload" @paste="openPaste" />
      </template>
    </PageHeader>

    <KnowledgeTabs v-model="tab" :tab-id="tabId" :document-count="documents.length" />

    <p class="knowledge-view__feedback" role="status">
      {{ feedback === 'indexed' ? translations.ready : feedback ? translations[feedback] : '' }}
    </p>
    <p v-if="loadingDocument" class="knowledge-view__feedback" role="status">
      {{ translations.loadingDocument }}
    </p>
    <p v-if="openError" class="knowledge-view__errors" role="alert">
      {{ translations.error(openError) }}
    </p>
    <ul v-if="importErrors.length" class="knowledge-view__errors" role="alert">
      <li v-for="(error, index) in importErrors" :key="index">
        {{ error.name }} · {{ translations.error(error.code) }}
      </li>
    </ul>

    <KnowledgeDocumentsPanel
      v-show="tab === 'documents'"
      :id="`${tabId}-document-panel`"
      role="tabpanel"
      :aria-labelledby="`${tabId}-documents`"
      :documents="documents"
      :busy="busy"
      @inspect="inspectRow"
      @import="upload"
    />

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
      :key="`${selectedSavedDocument ? 'server' : 'local'}-${selectedDocument.id}`"
      :document="selectedDocument"
      :indexed-chunks="indexedChunks"
      :preview-chunks="workspace.previewChunks"
      :busy="busy"
      :error="documentError ? translations.error(documentError) : ''"
      @index="indexDocument"
      @stop="workspace.stopKnowledgeOperation"
      @delete="deleteOpen = true"
      @close="closeInspector"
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
