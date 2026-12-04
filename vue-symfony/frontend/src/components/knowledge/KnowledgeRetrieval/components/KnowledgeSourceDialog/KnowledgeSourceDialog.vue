<script setup lang="ts">
import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import BaseDialog from '@/components/generic/BaseDialog/BaseDialog.vue'
import { ButtonVariant } from '@/components/generic/BaseButton/button-config'
import { useKnowledgeLibraryTranslations } from '@/features/knowledge/use-knowledge-library-translations'
import type { WorkspaceDocument, WorkspaceSource } from '@/features/workspace/workspace-types'

defineProps<{ source: WorkspaceSource; current?: WorkspaceDocument }>()
const emit = defineEmits<{ close: []; inspect: [id: string] }>()
const translations = useKnowledgeLibraryTranslations()
</script>

<template>
  <BaseDialog :title="source.name" :close-label="translations.close" wide @close="emit('close')">
    <div class="knowledge-source-dialog">
      <p>{{ translations.sourceInfo(source) }}</p>
      <p>
        {{
          !current
            ? translations.sourceDeleted
            : current.revision !== source.revision
              ? translations.sourceNewer
              : translations.sourceSnapshot
        }}
      </p>
      <blockquote>{{ source.text }}</blockquote>
      <dl>
        <div>
          <dt>{{ translations.chunkId }}</dt>
          <dd>
            <code>{{ source.chunkId }}</code>
          </dd>
        </div>
        <div>
          <dt>{{ translations.documentId }}</dt>
          <dd>
            <code>{{ source.documentId }}</code>
          </dd>
        </div>
      </dl>
      <p>{{ translations.matchedWords(source.matchedTerms) }}</p>
      <BaseButton
        v-if="current"
        :variant="ButtonVariant.Secondary"
        :action="() => emit('inspect', source.documentId)"
      >
        {{ translations.openCurrent }}
      </BaseButton>
    </div>
  </BaseDialog>
</template>

<style scoped lang="scss" src="./KnowledgeSourceDialog.scss"></style>
