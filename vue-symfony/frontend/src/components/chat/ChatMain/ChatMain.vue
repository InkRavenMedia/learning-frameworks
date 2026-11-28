<script setup lang="ts">
import { computed, shallowRef, toRef, useTemplateRef } from 'vue'

import BaseDialog from '@/components/generic/BaseDialog/BaseDialog.vue'
import PageHeader from '@/components/layout/PageHeader/PageHeader.vue'
import { PageHeaderVariant } from '@/components/layout/PageHeader/page-header-variant'
import ChatComposer from './components/ChatComposer/ChatComposer.vue'
import ChatMessages from './components/ChatMessages/ChatMessages.vue'
import ChatSuggestions from './components/ChatSuggestions/ChatSuggestions.vue'
import { useChatViewActions } from '@/features/chat/composables/actions/use-chat-view-actions'
import { useChatMessagesTranslations } from '@/features/chat/composables/translations/use-chat-messages-translations'
import { useChatViewTranslations } from '@/features/chat/composables/translations/use-chat-view-translations'
import { useChatMessagesAutoScroll } from '@/features/chat/composables/use-chat-messages-auto-scroll'
import { EVENTS as COMPOSER_EVENTS } from '@/features/chat/composer-config'
import { EVENTS as SUGGESTION_EVENTS } from '@/features/chat/suggestion-config'
import type { WorkspaceStore } from '@/stores/workspace'
import type { ChatMessageData, ChatMode, ChatSource } from '@/types/chat'

const props = defineProps<{
  messages: ChatMessageData[]
  activeConversationId: string
  disabled?: boolean
  sendMessage: WorkspaceStore['sendMessage']
}>()

const draft = defineModel<string>({ required: true })
const mode = defineModel<ChatMode>('mode', { required: true })

const translations = useChatViewTranslations()
const messagesTranslations = useChatMessagesTranslations()
const isEmpty = computed(() => props.messages.length === 0)
const selectedSource = shallowRef<ChatSource>()
const scrollContainer = useTemplateRef<HTMLElement>('scroll')
const activeConversationId = toRef(props, 'activeConversationId')

useChatMessagesAutoScroll(scrollContainer, activeConversationId, toRef(props, 'messages'))

const { submitMessage, selectSuggestion, sendRejection } = useChatViewActions({
  draft,
  mode,
  activeConversationId,
  sendMessage: props.sendMessage,
})
</script>

<template>
  <div class="chat-main" :class="{ 'chat-main--empty': isEmpty }">
    <div class="chat-main__header">
      <PageHeader
        :title="isEmpty ? translations.welcome.title : translations.conversationLabel"
        :second-line="isEmpty ? translations.welcome.secondLine : undefined"
        :description="isEmpty ? translations.welcome.description : undefined"
        :variant="isEmpty ? PageHeaderVariant.Standard : PageHeaderVariant.Compact"
      />
    </div>

    <section
      ref="scroll"
      class="chat-main__scroll"
      :aria-label="messagesTranslations.sectionLabel"
      tabindex="0"
    >
      <ChatMessages :messages="messages" @select-source="selectedSource = $event" />
      <ChatSuggestions v-if="isEmpty" :mode="mode" @[SUGGESTION_EVENTS.select]="selectSuggestion" />
    </section>

    <div class="chat-main__composer">
      <p v-if="sendRejection" class="chat-main__send-error" role="alert">
        {{ translations.sendRejection(sendRejection) }}
      </p>
      <ChatComposer
        v-model="draft"
        v-model:mode="mode"
        :disabled="disabled"
        @[COMPOSER_EVENTS.submit]="submitMessage"
      />
    </div>

    <BaseDialog
      v-if="selectedSource"
      :title="selectedSource.name"
      :close-label="translations.close"
      @close="selectedSource = undefined"
    >
      <p>{{ translations.sourceRevision(selectedSource.revision, selectedSource.order) }}</p>
      <blockquote class="chat-main__source-text">{{ selectedSource.text }}</blockquote>
    </BaseDialog>
  </div>
</template>

<style scoped lang="scss" src="./ChatMain.scss"></style>
