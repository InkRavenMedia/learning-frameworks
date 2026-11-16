<script setup lang="ts">
import { Info, Search } from '@lucide/vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import BaseDialog from '@/components/generic/BaseDialog/BaseDialog.vue'
import KnowledgeDocumentInspector from '@/components/knowledge/KnowledgeDocumentInspector/KnowledgeDocumentInspector.vue'
import KnowledgeDocumentList from '@/components/knowledge/KnowledgeDocumentList/KnowledgeDocumentList.vue'
import KnowledgeFlow from '@/components/knowledge/KnowledgeFlow/KnowledgeFlow.vue'
import KnowledgeImport from '@/components/knowledge/KnowledgeImport/KnowledgeImport.vue'
import KnowledgePasteDialog from '@/components/knowledge/KnowledgePasteDialog/KnowledgePasteDialog.vue'
import KnowledgeRetrieval from '@/components/knowledge/KnowledgeRetrieval/KnowledgeRetrieval.vue'
import PageHeader from '@/components/layout/PageHeader/PageHeader.vue'
import { ButtonVariant } from '@/features/generic/button-config'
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
