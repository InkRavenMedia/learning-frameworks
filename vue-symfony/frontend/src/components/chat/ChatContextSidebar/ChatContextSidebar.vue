<script setup lang="ts">
import ChatContextKnowledge from './components/ChatContextKnowledge/ChatContextKnowledge.vue'
import ChatContextNotice from './components/ChatContextNotice/ChatContextNotice.vue'
import ChatContextOverview from './components/ChatContextOverview/ChatContextOverview.vue'
import { useChatContextSidebarTranslations } from '@/features/chat/composables/translations/use-chat-context-sidebar-translations'

import type { ChatMode } from '@/types/chat'

withDefaults(
  defineProps<{
    mode: ChatMode
    readyDocuments?: number
    indexedChunks?: number
  }>(),
  {
    readyDocuments: 0,
    indexedChunks: 0,
  },
)

const translations = useChatContextSidebarTranslations()
</script>

<template>
  <aside class="chat-context-sidebar" :aria-label="translations.label">
    <ChatContextOverview :mode="mode" />

    <ChatContextKnowledge :ready-documents="readyDocuments" :indexed-chunks="indexedChunks" />

    <ChatContextNotice :mode="mode" />
  </aside>
</template>

<style scoped lang="scss" src="./ChatContextSidebar.scss"></style>
