<script setup lang="ts">
import { computed, ref, useId } from 'vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import BaseDialog from '@/components/generic/BaseDialog/BaseDialog.vue'
import { ButtonVariant } from '@/components/generic/BaseButton/button-config'
import { formatKnowledgeSize } from '@/features/knowledge/knowledge-document-rows'
import { useKnowledgeLibraryTranslations } from '@/features/knowledge/use-knowledge-library-translations'
import type {
  WorkspaceChunk,
  WorkspaceChunkPreview,
  WorkspaceChunkSettings,
  WorkspaceDocument,
} from '@/features/workspace/workspace-types'
import { useTranslations } from '@/i18n/use-translations'

type InspectorDocument = Pick<WorkspaceDocument, 'id' | 'name' | 'text' | 'size' | 'status'> &
  Partial<Pick<WorkspaceDocument, 'settings' | 'revision'>>

const props = defineProps<{
  document: InspectorDocument
  indexedChunks: WorkspaceChunk[]
  previewChunks: (text: string, settings: WorkspaceChunkSettings) => WorkspaceChunkPreview[]
  busy: boolean
  error: string
}>()
const emit = defineEmits<{
  close: []
  index: [settings: WorkspaceChunkSettings]
  stop: []
  delete: []
}>()

const translations = useKnowledgeLibraryTranslations()
const { locale } = useTranslations()
const size = ref(props.document.settings?.size)
const overlap = ref(props.document.settings?.overlap)
const visible = ref(40)
const copyStatus = ref<'copied' | 'copyFailed'>()
const sizeId = useId()
const overlapId = useId()
const settings = computed(() => ({ size: Number(size.value), overlap: Number(overlap.value) }))
const preview = computed(() => {
  if (!props.document.settings) return null

  try {
    return props.previewChunks(props.document.text, settings.value)
  } catch {
    return null
  }
})
const applied = computed(
  () =>
    props.document.status === 'ready' &&
    props.document.settings?.size === settings.value.size &&
    props.document.settings?.overlap === settings.value.overlap,
)
const chunks = computed(() => (applied.value ? props.indexedChunks : (preview.value ?? [])))
const processing = computed(() => props.document.status === 'processing')

function stopIndexing(event: MouseEvent) {
  if (!processing.value) return
  event.preventDefault()
  emit('stop')
}

async function copyId() {
  try {
    await navigator.clipboard.writeText(props.document.id)
    copyStatus.value = 'copied'
  } catch {
    copyStatus.value = 'copyFailed'
  }
}
</script>

<template>
  <BaseDialog :title="document.name" :close-label="translations.close" wide @close="emit('close')">
    <div class="knowledge-inspector">
      <div class="knowledge-inspector__meta">
        <span>{{ translations.statuses[document.status] }}</span>
        <span v-if="document.revision !== undefined">
          {{ translations.revision(formatKnowledgeSize(document.size, locale), document.revision) }}
        </span>
        <span v-else>{{
          translations.sourceSize(formatKnowledgeSize(document.size, locale))
        }}</span>
        <code>{{ document.id }}</code>
        <BaseButton :variant="ButtonVariant.Secondary" :action="copyId">
          {{ translations.copyId }}
        </BaseButton>
      </div>
      <p role="status">{{ copyStatus ? translations[copyStatus] : '' }}</p>

      <details>
        <summary>{{ translations.readText }}</summary>
        <pre tabindex="0">{{ document.text }}</pre>
      </details>
      <p v-if="document.settings" class="knowledge-inspector__notice">
        {{ translations.demoNote }}
      </p>

      <form
        v-if="document.settings"
        class="knowledge-inspector__form"
        @submit.prevent="preview && emit('index', settings)"
      >
        <div class="knowledge-inspector__fields">
          <label :for="sizeId">
            {{ translations.chunkSize }}
            <input
              :id="sizeId"
              v-model.number="size"
              type="number"
              min="80"
              max="4000"
              required
              :disabled="busy"
            />
          </label>
          <label :for="overlapId">
            {{ translations.overlap }}
            <input
              :id="overlapId"
              v-model.number="overlap"
              type="number"
              min="0"
              :max="Math.max(0, Number(size) - 1)"
              required
              :disabled="busy"
            />
          </label>
        </div>
        <p
          v-if="!preview || error || document.status === 'error'"
          class="knowledge-inspector__error"
          role="alert"
        >
          {{ !preview ? translations.invalidChunks : error || translations.unknownError }}
        </p>
        <p role="status">{{ processing ? translations.working : '' }}</p>

        <h3>
          {{
            applied
              ? translations.indexedChunks(chunks.length)
              : translations.chunkPreview(chunks.length)
          }}
        </h3>
        <ol class="knowledge-inspector__chunks" role="list">
          <li v-for="chunk in chunks.slice(0, visible)" :key="chunk.order">
            <strong>{{ translations.chunkRange(chunk) }}</strong>
            <p>{{ chunk.text }}</p>
            <code v-if="'id' in chunk">{{ chunk.id }}</code>
          </li>
        </ol>
        <BaseButton
          v-if="chunks.length > visible"
          :variant="ButtonVariant.Secondary"
          :action="() => (visible += 40)"
        >
          {{ translations.more }}
        </BaseButton>

        <div class="knowledge-inspector__actions">
          <BaseButton
            :variant="ButtonVariant.Danger"
            :disabled="busy"
            :action="() => emit('delete')"
          >
            {{ translations.delete }}
          </BaseButton>
          <BaseButton
            :type="processing ? 'button' : 'submit'"
            :variant="ButtonVariant.Primary"
            :disabled="!processing && (busy || !preview)"
            :action="stopIndexing"
          >
            {{
              processing
                ? translations.stop
                : document.status === 'ready'
                  ? translations.rebuildIndex
                  : translations.createIndex
            }}
          </BaseButton>
        </div>
      </form>
    </div>
  </BaseDialog>
</template>

<style scoped lang="scss" src="./KnowledgeDocumentInspector.scss"></style>
