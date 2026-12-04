<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { computed, nextTick, shallowRef, useId } from 'vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import WorkspaceRunDialog from '@/components/workspace/WorkspaceRunDialog/WorkspaceRunDialog.vue'
import { ButtonVariant } from '@/components/generic/BaseButton/button-config'
import { useKnowledgeLibraryTranslations } from '@/features/knowledge/use-knowledge-library-translations'
import { useKnowledgeRetrieval } from '@/features/knowledge/use-knowledge-retrieval'
import type { WorkspaceSource } from '@/features/workspace/workspace-types'
import { useWorkspaceStore } from '@/stores/workspace'
import KnowledgeSourceDialog from './components/KnowledgeSourceDialog/KnowledgeSourceDialog.vue'

const emit = defineEmits<{ inspect: [id: string] }>()
const workspace = useWorkspaceStore()
const translations = useKnowledgeLibraryTranslations()
const { askInChat, error, limit, pending, query, readyDocuments, response, run, scope, search } =
  useKnowledgeRetrieval(workspace)
const source = shallowRef<WorkspaceSource>()
const currentDocument = computed(() =>
  workspace.state.documents.find(({ id }) => id === source.value?.documentId),
)
const activityOpen = shallowRef(false)
const queryId = useId()
const scopeId = useId()
const limitId = useId()

function stopSearch(event: MouseEvent) {
  if (!pending.value) return
  event.preventDefault()
  workspace.stopKnowledgeOperation()
}

async function inspectDocument(id: string) {
  source.value = undefined
  await nextTick()
  emit('inspect', id)
}
</script>

<template>
  <div class="knowledge-retrieval">
    <form class="knowledge-retrieval__form" @submit.prevent="search">
      <label :for="queryId">
        {{ translations.query }}
        <input
          :id="queryId"
          v-model="query"
          type="search"
          required
          maxlength="20000"
          :disabled="pending"
        />
      </label>
      <label :for="scopeId">
        {{ translations.scope }}
        <select :id="scopeId" v-model="scope" :disabled="pending">
          <option value="">{{ translations.allReady }}</option>
          <option v-for="document in readyDocuments" :key="document.id" :value="document.id">
            {{ document.name }}
          </option>
        </select>
      </label>
      <label :for="limitId">
        {{ translations.limit }}
        <select :id="limitId" v-model.number="limit" :disabled="pending">
          <option v-for="count in 10" :key="count" :value="count">{{ count }}</option>
        </select>
      </label>
      <BaseButton
        :variant="ButtonVariant.Primary"
        :type="pending ? 'button' : 'submit'"
        :disabled="!pending && (workspace.knowledgeBusy || !query.trim())"
        :action="stopSearch"
      >
        {{ pending ? translations.stop : translations.search }}
      </BaseButton>
    </form>

    <p class="knowledge-retrieval__note">{{ translations.retrievalNote }}</p>
    <p role="status">
      {{ pending ? translations.searching : error === 'CANCELLED' ? translations.stopped : '' }}
    </p>
    <p v-if="error && error !== 'CANCELLED'" class="knowledge-retrieval__error" role="alert">
      {{ error === 'DRAFT_LIMIT' ? translations.draftLimit : translations.error(error) }}
    </p>
    <p v-if="!pending && !response && !error" class="knowledge-retrieval__empty">
      {{ translations.retrievalEmpty }}
    </p>

    <template v-if="response">
      <div class="knowledge-retrieval__results-header">
        <h2>{{ translations.matches(response.results.length) }}</h2>
        <BaseButton
          v-if="run"
          :variant="ButtonVariant.Secondary"
          :action="() => (activityOpen = true)"
        >
          {{ translations.activity }}
        </BaseButton>
      </div>
      <p v-if="!response.results.length" class="knowledge-retrieval__empty">
        {{ translations.noPassages }}
      </p>
      <article
        v-for="result in response.results"
        :key="result.chunkId"
        class="knowledge-retrieval__result"
      >
        <h3>{{ result.name }}</h3>
        <p>{{ result.text.slice(0, 360) }}{{ result.text.length > 360 ? '…' : '' }}</p>
        <small>{{ translations.matchedWords(result.matchedTerms) }}</small>
        <BaseButton :variant="ButtonVariant.Secondary" :action="() => (source = result)">
          {{ translations.source }}
          <ArrowUpRight aria-hidden="true" />
        </BaseButton>
      </article>
      <BaseButton :variant="ButtonVariant.Secondary" :action="askInChat">
        {{ translations.ask }}
      </BaseButton>
    </template>

    <KnowledgeSourceDialog
      v-if="source"
      :source="source"
      :current="currentDocument"
      @inspect="inspectDocument"
      @close="source = undefined"
    />

    <WorkspaceRunDialog
      v-if="activityOpen && run"
      :title="translations.activityTitle"
      :run="run"
      @close="activityOpen = false"
    />
  </div>
</template>

<style scoped lang="scss" src="./KnowledgeRetrieval.scss"></style>
