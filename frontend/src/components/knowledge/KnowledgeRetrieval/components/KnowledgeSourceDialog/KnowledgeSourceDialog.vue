<script setup lang="ts">
import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import BaseDialog from '@/components/generic/BaseDialog/BaseDialog.vue'
import { ButtonVariant } from '@/features/generic/button-config'
import { useKnowledgeLibraryTranslations } from '@/features/knowledge/use-knowledge-library-translations'
import type { WorkspaceDocument, WorkspaceSource } from '@/features/workspace/workspace-types'

defineProps<{ source: WorkspaceSource; current?: WorkspaceDocument }>()
const emit = defineEmits<{ close: []; inspect: [id: string] }>()
const translations = useKnowledgeLibraryTranslations()
</script>

<template>
  <BaseDialog
    :title="source.name"
    :close-label="translations.text('close')"
    wide
    @close="emit('close')"
  >
    <div class="knowledge-source-dialog">
      <p>
        {{
          translations.text('sourceInfo', {
            revision: source.revision,
            order: source.order,
            start: source.start,
            end: source.end,
          })
        }}
      </p>
      <p>
        {{
          translations.text(
            !current
              ? 'sourceDeleted'
              : current.revision !== source.revision
                ? 'sourceNewer'
                : 'sourceSnapshot',
          )
        }}
      </p>
      <blockquote>{{ source.text }}</blockquote>
      <dl>
        <div>
          <dt>{{ translations.text('chunkId') }}</dt>
          <dd>
            <code>{{ source.chunkId }}</code>
          </dd>
        </div>
        <div>
          <dt>{{ translations.text('documentId') }}</dt>
          <dd>
            <code>{{ source.documentId }}</code>
          </dd>
        </div>
      </dl>
      <p>{{ translations.text('matchedWords', { words: source.matchedTerms.join(', ') }) }}</p>
      <BaseButton
        v-if="current"
        :variant="ButtonVariant.Secondary"
        :action="() => emit('inspect', source.documentId)"
      >
        {{ translations.text('openCurrent') }}
      </BaseButton>
    </div>
  </BaseDialog>
</template>

<style scoped lang="scss" src="./KnowledgeSourceDialog.scss"></style>
