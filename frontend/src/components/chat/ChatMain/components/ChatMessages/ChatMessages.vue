<script setup lang="ts">
import ChatMessage from '../ChatMessage/ChatMessage.vue'
import ChatMessagesWelcome from '../ChatMessagesWelcome/ChatMessagesWelcome.vue'
import { EVENTS } from '@/features/chat/messages-config'

import type { ChatMessageData, ChatSource } from '@/types/chat'

defineProps<{
  messages: ChatMessageData[]
}>()

const emit = defineEmits<{
  selectSource: [source: ChatSource]
}>()

const selectSource = function (source: ChatSource) {
  emit(EVENTS.selectSource, source)
}
</script>

<template>
  <div class="chat-messages">
    <div class="chat-messages__list" role="log" aria-live="polite" aria-relevant="additions text">
      <ChatMessage
        v-for="message in messages"
        :key="message.id"
        :message="message"
        @[EVENTS.selectSource]="selectSource"
      />
    </div>

    <ChatMessagesWelcome v-if="!messages.length" />
  </div>
</template>

<style scoped lang="scss" src="./ChatMessages.scss"></style>
