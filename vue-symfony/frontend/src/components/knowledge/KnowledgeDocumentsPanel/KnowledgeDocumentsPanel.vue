<script setup lang="ts">
import { Info } from '@lucide/vue'

import type { KnowledgeDocumentRow } from '@/features/knowledge/knowledge-document-rows'
import { useKnowledgeLibraryTranslations } from '@/features/knowledge/use-knowledge-library-translations'

import KnowledgeDocumentList from '../KnowledgeDocumentList/KnowledgeDocumentList.vue'
import KnowledgeFlow from '../KnowledgeFlow/KnowledgeFlow.vue'
import KnowledgeImport from '../KnowledgeImport/KnowledgeImport.vue'

defineProps<{ documents: KnowledgeDocumentRow[]; busy: boolean }>()
const emit = defineEmits<{ inspect: [document: KnowledgeDocumentRow]; import: [files: File[]] }>()
const translations = useKnowledgeLibraryTranslations()
</script>

<template>
  <div class="knowledge-documents-panel">
    <div>
      <KnowledgeDocumentList :documents="documents" @inspect="emit('inspect', $event)" />
      <KnowledgeImport :busy="busy" dropzone @import="emit('import', $event)" />
      <p class="knowledge-documents-panel__format-note">
        <Info aria-hidden="true" />
        {{ translations.formatNote }}
      </p>
    </div>
    <KnowledgeFlow />
  </div>
</template>

<style scoped lang="scss" src="./KnowledgeDocumentsPanel.scss"></style>
