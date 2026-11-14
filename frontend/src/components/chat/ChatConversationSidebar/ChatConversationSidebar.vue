<script setup lang="ts">
import { Plus } from '@lucide/vue'

import ChatConversationList from './components/ChatConversationList/ChatConversationList.vue'
import ChatConversationSidebarNote from './components/ChatConversationSidebarNote/ChatConversationSidebarNote.vue'
import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import { useChatConversationSidebarTranslations } from '@/features/chat/composables/translations/use-chat-conversation-sidebar-translations'
import { EVENTS } from '@/features/chat/conversation-sidebar-config'

import type { ChatConversation } from '@/types/chat'

defineProps<{
  conversations: ChatConversation[]
  activeId: string
  limitMessage?: string
}>()

const emit = defineEmits<{
  new: []
  open: [id: string]
  rename: []
  delete: []
  workspace: []
}>()

const translations = useChatConversationSidebarTranslations()

const openConversation = function (conversationId: string) {
  emit(EVENTS.open, conversationId)
}
</script>

<template>
  <aside class="chat-conversation-sidebar" :aria-label="translations.historyLabel">
    <div class="chat-conversation-sidebar__heading">
      {{ translations.heading }}
      <span> / {{ String(conversations.length).padStart(2, '0') }} </span>
    </div>

    <BaseButton class="chat-conversation-sidebar__new" :action="() => $emit(EVENTS.new)">
      <span>{{ translations.newConversation }}</span>
      <Plus class="chat-conversation-sidebar__new-icon" aria-hidden="true" />
    </BaseButton>

    <p v-if="limitMessage" class="chat-conversation-sidebar__limit" role="alert">
      {{ limitMessage }}
    </p>

    <ChatConversationList
      :conversations="conversations"
      :active-id="activeId"
      @[EVENTS.open]="openConversation"
      @[EVENTS.rename]="$emit(EVENTS.rename)"
      @[EVENTS.delete]="$emit(EVENTS.delete)"
    />

    <ChatConversationSidebarNote @workspace="emit('workspace')" />
  </aside>
</template>

<style scoped lang="scss" src="./ChatConversationSidebar.scss"></style>
