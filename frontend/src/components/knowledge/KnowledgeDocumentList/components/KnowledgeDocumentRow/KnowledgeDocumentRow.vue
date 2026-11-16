<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { computed, toRef } from 'vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import {
  formatKnowledgeSize,
  type KnowledgeDocumentRow,
} from '@/features/knowledge/knowledge-document-rows'
import { useKnowledgeDocumentRowTranslations } from '@/features/knowledge/use-knowledge-library-translations'
import { useTranslations } from '@/i18n/use-translations'

const props = defineProps<{
  document: KnowledgeDocumentRow
  readonly?: boolean
}>()
const emit = defineEmits<{ inspect: [id: string] }>()
const translations = useKnowledgeDocumentRowTranslations(toRef(props, 'document'))
const { locale } = useTranslations()
const dateFormat = computed(
  () => new Intl.DateTimeFormat(locale.value, { month: 'short', day: 'numeric' }),
)
</script>

<template>
  <BaseButton :disabled="props.readonly" :action="() => emit('inspect', document.id)">
    <span class="knowledge-document-list__file">
      <span class="knowledge-document-list__type">{{ document.type.toUpperCase() }}</span>
      <span>
        {{ document.name }}
        <small>
          {{ translations.origin }} · {{ formatKnowledgeSize(document.size, locale) }} ·
          {{ dateFormat.format(new Date(document.createdAt)) }}
        </small>
      </span>
    </span>

    <span class="knowledge-document-list__count" :aria-label="translations.passages">
      {{ String(document.indexedPassages).padStart(2, '0') }}
    </span>
    <span class="knowledge-document-list__status" :data-status="document.status">
      {{ translations.status }}
    </span>
    <ArrowUpRight
      v-if="!props.readonly"
      class="knowledge-document-list__arrow"
      aria-hidden="true"
    />
  </BaseButton>
</template>

<style scoped lang="scss" src="./KnowledgeDocumentRow.scss"></style>
