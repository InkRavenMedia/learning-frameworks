<script setup lang="ts">
import { Search } from '@lucide/vue'
import { computed, ref, useId } from 'vue'

import {
  formatKnowledgeSize,
  type KnowledgeDocumentRow as DocumentRow,
} from '@/features/knowledge/knowledge-document-rows'
import { useKnowledgeLibraryTranslations } from '@/features/knowledge/use-knowledge-library-translations'
import { useTranslations } from '@/i18n/use-translations'

import KnowledgeDocumentRow from './components/KnowledgeDocumentRow/KnowledgeDocumentRow.vue'

const props = defineProps<{ documents: DocumentRow[] }>()
const emit = defineEmits<{ inspect: [id: string] }>()
const filter = ref('')
const filterId = useId()
const translations = useKnowledgeLibraryTranslations()
const { locale } = useTranslations()

const filtered = computed(() => {
  const term = filter.value.trim().toLocaleLowerCase()
  return props.documents.filter(({ name }) => name.toLocaleLowerCase().includes(term))
})
const totals = computed(() => ({
  documents: props.documents.length,
  chunks: props.documents.reduce((sum, document) => sum + document.indexedPassages, 0),
  size: formatKnowledgeSize(
    props.documents.reduce((sum, document) => sum + document.size, 0),
    locale.value,
  ),
}))
</script>

<template>
  <div class="knowledge-document-list">
    <div class="knowledge-document-list__toolbar">
      <label class="knowledge-document-list__filter" :for="filterId">
        <Search aria-hidden="true" />
        <input
          :id="filterId"
          v-model="filter"
          type="search"
          :aria-label="translations.filter"
          :placeholder="translations.filterPlaceholder"
        />
      </label>
      <p class="knowledge-document-list__summary">
        {{ translations.summary(totals) }}<br />
        {{ translations.sourceSize(totals.size) }}
      </p>
    </div>

    <template v-if="filtered.length">
      <div class="knowledge-document-list__columns" aria-hidden="true">
        <span>{{ translations.document }}</span>
        <span>{{ translations.chunks }}</span>
        <span>{{ translations.status }}</span>
      </div>
      <ul class="knowledge-document-list__rows" role="list">
        <li
          v-for="document in filtered"
          :key="`${document.readonly ? 'server' : 'local'}-${document.id}`"
          class="knowledge-document-list__row"
        >
          <KnowledgeDocumentRow
            class="knowledge-document-list__open"
            :document="document"
            :readonly="document.readonly"
            @inspect="emit('inspect', $event)"
          />
        </li>
      </ul>
    </template>
    <p v-else class="knowledge-document-list__empty">
      {{ documents.length ? translations.noMatches : translations.empty }}
    </p>
  </div>
</template>

<style scoped lang="scss" src="./KnowledgeDocumentList.scss"></style>
