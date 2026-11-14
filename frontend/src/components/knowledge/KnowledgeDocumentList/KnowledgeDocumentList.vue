<script setup lang="ts">
import { ArrowUpRight, Search } from '@lucide/vue'
import { computed, ref, useId } from 'vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import {
  formatKnowledgeSize,
  type KnowledgeDocumentRow,
} from '@/features/knowledge/knowledge-document-rows'
import { useKnowledgeLibraryTranslations } from '@/features/knowledge/use-knowledge-library-translations'
import { useTranslations } from '@/i18n/use-translations'

const props = defineProps<{ documents: KnowledgeDocumentRow[] }>()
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
const dateFormat = computed(
  () => new Intl.DateTimeFormat(locale.value, { month: 'short', day: 'numeric' }),
)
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
          :aria-label="translations.text('filter')"
          :placeholder="translations.text('filterPlaceholder')"
        />
      </label>
      <p class="knowledge-document-list__summary">
        {{ translations.text('summary', totals) }}<br />
        {{ translations.text('sourceSize', totals) }}
      </p>
    </div>

    <template v-if="filtered.length">
      <div class="knowledge-document-list__columns" aria-hidden="true">
        <span>{{ translations.text('document') }}</span>
        <span>{{ translations.text('chunks') }}</span>
        <span>{{ translations.text('status') }}</span>
      </div>
      <ul class="knowledge-document-list__rows" role="list">
        <li v-for="document in filtered" :key="document.id" class="knowledge-document-list__row">
          <BaseButton
            class="knowledge-document-list__open"
            :action="() => emit('inspect', document.id)"
          >
            <span class="knowledge-document-list__file">
              <span class="knowledge-document-list__type">{{ document.type.toUpperCase() }}</span>
              <span>
                {{ document.name }}
                <small>
                  {{ translations.text(document.sample ? 'sample' : 'local') }} ·
                  {{ formatKnowledgeSize(document.size, locale) }} ·
                  {{ dateFormat.format(new Date(document.createdAt)) }}
                </small>
              </span>
            </span>

            <span
              class="knowledge-document-list__count"
              :aria-label="translations.passages(document.indexedPassages)"
            >
              {{ String(document.indexedPassages).padStart(2, '0') }}
            </span>
            <span class="knowledge-document-list__status" :data-status="document.status">
              {{ translations.status(document.status) }}
            </span>
            <ArrowUpRight class="knowledge-document-list__arrow" aria-hidden="true" />
          </BaseButton>
        </li>
      </ul>
    </template>
    <p v-else class="knowledge-document-list__empty">
      {{ documents.length ? translations.text('noMatches') : translations.empty }}
    </p>
  </div>
</template>

<style scoped lang="scss" src="./KnowledgeDocumentList.scss"></style>
