<script setup lang="ts">
import { MessageSquare } from '@lucide/vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import { useChatConversationListTranslations } from '@/features/chat/composables/translations/use-chat-conversation-list-translations'
import { EVENTS } from '@/features/chat/conversation-sidebar-config'

import type { ChatConversation } from '@/types/chat'

const props = defineProps<{
  conversations: ChatConversation[]
  activeId: string
}>()

defineEmits<{
  open: [id: string]
  rename: []
  delete: []
}>()

const translations = useChatConversationListTranslations()

const getAriaCurrent = function (conversation: ChatConversation): 'true' | undefined {
  return conversation.id === props.activeId ? 'true' : undefined
}

const getActiveClass = function (conversation: ChatConversation): string | undefined {
  return conversation.id === props.activeId ? 'chat-conversation-sidebar__item--active' : undefined
}
</script>

<template>
  <div class="chat-conversation-sidebar__content">
    <div class="chat-conversation-sidebar__label">{{ translations.conversationsLabel }}</div>

    <div class="chat-conversation-sidebar__list">
      <BaseButton
        v-for="conversation in conversations"
        :key="conversation.id"
        class="chat-conversation-sidebar__item"
        :class="getActiveClass(conversation)"
        :aria-current="getAriaCurrent(conversation)"
        :action="() => $emit(EVENTS.open, conversation.id)"
      >
        <MessageSquare class="chat-conversation-sidebar__item-icon" aria-hidden="true" />

        <span>
          {{ conversation.title }}
        </span>
      </BaseButton>
    </div>

    <div class="chat-conversation-sidebar__actions">
      <BaseButton :action="() => $emit(EVENTS.rename)">{{ translations.rename }}</BaseButton>

      <BaseButton :action="() => $emit(EVENTS.delete)">{{ translations.delete }}</BaseButton>
    </div>
  </div>
</template>

<style scoped lang="scss" src="./ChatConversationList.scss"></style>
