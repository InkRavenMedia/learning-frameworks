<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'

import { useChatContextKnowledgeTranslations } from '@/features/chat/composables/translations/use-chat-context-knowledge-translations'

withDefaults(
  defineProps<{
    readyDocuments?: number
    indexedChunks?: number
  }>(),
  {
    readyDocuments: 0,
    indexedChunks: 0,
  },
)

const translations = useChatContextKnowledgeTranslations()
</script>

<template>
  <div class="chat-context-sidebar__library">
    <div class="chat-context-sidebar__muted">{{ translations.heading }}</div>

    <div class="chat-context-sidebar__stat">
      <span>{{ translations.readyDocuments }}</span>

      <span>
        {{ String(readyDocuments).padStart(2, '0') }}
      </span>
    </div>

    <div class="chat-context-sidebar__stat">
      <span>{{ translations.indexedChunks }}</span>

      <span>
        {{ String(indexedChunks).padStart(2, '0') }}
      </span>
    </div>

    <RouterLink class="chat-context-sidebar__link" :to="{ name: 'knowledge' }">
      {{ translations.exploreLibrary }}
      <ArrowUpRight class="chat-context-sidebar__link-icon" aria-hidden="true" />
    </RouterLink>
  </div>
</template>

<style scoped lang="scss" src="./ChatContextKnowledge.scss"></style>
