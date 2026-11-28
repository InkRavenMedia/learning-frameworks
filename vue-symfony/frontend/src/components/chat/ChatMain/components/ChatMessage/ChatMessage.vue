<script setup lang="ts">
import { ArrowUpRight, Sparkles } from '@lucide/vue'
import { toRef } from 'vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import { useChatMessageTranslations } from '@/features/chat/composables/translations/use-chat-message-translations'
import { EVENTS } from '@/features/chat/messages-config'

import type { ChatMessageData, ChatSource } from '@/types/chat'

const props = defineProps<{
  message: ChatMessageData
}>()

const emit = defineEmits<{
  selectSource: [source: ChatSource]
}>()

const message = toRef(props, 'message')
const translations = useChatMessageTranslations(message)

const getMessageClasses = function (message: ChatMessageData): string[] {
  return [`chat-message--${message.role}`, `chat-message--${message.status}`]
}

const getAuthorTranslate = function (message: ChatMessageData): 'no' | undefined {
  return message.role === 'assistant' ? 'no' : undefined
}
</script>

<template>
  <article class="chat-message" :class="getMessageClasses(message)">
    <header class="chat-message__header">
      <span class="chat-message__avatar" aria-hidden="true">
        <Sparkles
          v-if="message.role === 'assistant'"
          class="chat-message__avatar-icon"
          aria-hidden="true"
        />
        <ArrowUpRight v-else class="chat-message__avatar-icon" aria-hidden="true" />
      </span>

      <span :translate="getAuthorTranslate(message)">
        {{ translations.authorLabel }}
      </span>

      <span v-if="message.role === 'assistant'" class="chat-message__mode">
        {{ translations.demoLabel }} / {{ translations.modeLabel }}
      </span>
    </header>

    <div class="chat-message__content">
      {{ message.content }}
    </div>

    <div
      v-if="translations.statusLabel"
      class="chat-message__status"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <span class="chat-message__status-dot" aria-hidden="true"></span>
      {{ translations.statusLabel }}
    </div>

    <ul
      v-if="message.sources.length"
      class="chat-message__sources"
      :aria-label="translations.sourcesLabel"
    >
      <li v-for="source in message.sources" :key="source.id">
        <BaseButton class="chat-message__source" :action="() => emit(EVENTS.selectSource, source)">
          <span>{{ source.name }}</span>
          <span>{{ translations.sourceReference(source.order) }}</span>
        </BaseButton>
      </li>
    </ul>
  </article>
</template>

<style scoped lang="scss" src="./ChatMessage.scss"></style>
