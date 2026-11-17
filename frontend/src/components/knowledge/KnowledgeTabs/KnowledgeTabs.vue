<script setup lang="ts">
import { Search } from '@lucide/vue'
import { nextTick } from 'vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import { useKnowledgeLibraryTranslations } from '@/features/knowledge/use-knowledge-library-translations'
import type { LibraryTab } from '@/features/knowledge/use-knowledge-view-actions'

const props = defineProps<{ tabId: string; documentCount: number }>()
const tab = defineModel<LibraryTab>({ required: true })
const translations = useKnowledgeLibraryTranslations()

async function switchTab(event: KeyboardEvent) {
  if (event.key === 'Home') tab.value = 'documents'
  else if (event.key === 'End') tab.value = 'retrieval'
  else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    tab.value = tab.value === 'documents' ? 'retrieval' : 'documents'
  } else return

  event.preventDefault()
  await nextTick()
  document.getElementById(`${props.tabId}-${tab.value}`)?.focus()
}
</script>

<template>
  <div
    class="knowledge-tabs"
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
      <span>{{ String(documentCount).padStart(2, '0') }}</span>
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
</template>

<style scoped lang="scss" src="./KnowledgeTabs.scss"></style>
