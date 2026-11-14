<script setup lang="ts">
import { Plus, Upload } from '@lucide/vue'
import { ref, useTemplateRef } from 'vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import { ButtonVariant } from '@/features/generic/button-config'
import { useKnowledgeLibraryTranslations } from '@/features/knowledge/use-knowledge-library-translations'

const props = defineProps<{ busy: boolean; dropzone?: boolean }>()
const emit = defineEmits<{ import: [files: File[]]; paste: [] }>()

const input = useTemplateRef<HTMLInputElement>('input')
const dragging = ref(false)
const translations = useKnowledgeLibraryTranslations()

function importFiles(files: FileList | null | undefined) {
  if (!props.busy && files?.length) emit('import', Array.from(files))
}

function chooseFiles(event: Event) {
  if (!(event.target instanceof HTMLInputElement)) return
  importFiles(event.target.files)
  event.target.value = ''
}

function dropFiles(event: DragEvent) {
  dragging.value = false
  importFiles(event.dataTransfer?.files)
}
</script>

<template>
  <div class="knowledge-import">
    <input
      ref="input"
      type="file"
      accept=".txt,.md,text/plain,text/markdown"
      :disabled="busy"
      multiple
      hidden
      @change="chooseFiles"
    />

    <BaseButton
      v-if="dropzone"
      class="knowledge-import__dropzone"
      :class="{ 'knowledge-import__dropzone--dragging': dragging }"
      :disabled="busy"
      :action="() => input?.click()"
      @dragover.prevent="dragging = !busy"
      @dragleave="dragging = false"
      @drop.prevent="dropFiles"
    >
      <Upload aria-hidden="true" />
      <span>
        {{ translations.text('drop') }}
        <small>{{ translations.text('formats') }}</small>
      </span>
    </BaseButton>

    <div v-else class="knowledge-import__actions">
      <BaseButton :variant="ButtonVariant.Secondary" :disabled="busy" :action="() => emit('paste')">
        {{ translations.text('paste') }}
        <Plus aria-hidden="true" />
      </BaseButton>
      <BaseButton :variant="ButtonVariant.Primary" :disabled="busy" :action="() => input?.click()">
        {{ translations.text('upload') }}
        <Upload aria-hidden="true" />
      </BaseButton>
    </div>
  </div>
</template>

<style scoped lang="scss" src="./KnowledgeImport.scss"></style>
