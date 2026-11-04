<script setup lang="ts">
import { toRef } from 'vue'

import ChatMessage from './components/ChatMessage/ChatMessage.vue'
import ChatMessagesWelcome from './components/ChatMessagesWelcome/ChatMessagesWelcome.vue'
import { useChatMessagesAutoScroll } from '@/features/chat/composables/use-chat-messages-auto-scroll'
import { useChatMessagesTranslations } from '@/features/chat/composables/translations/use-chat-messages-translations'
import { EVENTS } from '@/features/chat/messages-config'

import type { ChatMessageData, ChatSource } from '@/types/chat'

const props = defineProps<{
  messages: ChatMessageData[]
}>()

const emit = defineEmits<{
  selectSource: [source: ChatSource]
}>()

const translations = useChatMessagesTranslations()
const { messagesElement, latestMessageMarker } = useChatMessagesAutoScroll(toRef(props, 'messages'))

const selectSource = function (source: ChatSource) {
  emit(EVENTS.selectSource, source)
}
</script>

<template>
  <section ref="messagesElement" class="chat-messages" :aria-label="translations.sectionLabel">
    <div class="chat-messages__list" role="log" aria-live="polite" aria-relevant="additions text">
      <ChatMessage
        v-for="message in messages"
        :key="message.id"
        :message="message"
        @[EVENTS.selectSource]="selectSource"
      />

      <span
        v-if="messages.length"
        ref="latestMessageMarker"
        class="chat-messages__latest-marker"
        aria-hidden="true"
      ></span>
    </div>

    <ChatMessagesWelcome v-if="!messages.length" />
  </section>
</template>

<style scoped lang="scss" src="./ChatMessages.scss"></style>
