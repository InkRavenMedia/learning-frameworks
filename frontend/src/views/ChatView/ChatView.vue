<script setup lang="ts">
import { computed, inject, ref } from 'vue'

import ChatMain from '@/components/chat/ChatMain/ChatMain.vue'
import ChatHeader from '@/components/chat/ChatMain/components/ChatHeader/ChatHeader.vue'
import ChatMessages from '@/components/chat/ChatMain/components/ChatMessages/ChatMessages.vue'
import ChatSuggestions from '@/components/chat/ChatMain/components/ChatSuggestions/ChatSuggestions.vue'
import ChatComposer from '@/components/chat/ChatMain/components/ChatComposer/ChatComposer.vue'
import ChatContextSidebar from '@/components/chat/ChatContextSidebar/ChatContextSidebar.vue'
import ChatConversationSidebar from '@/components/chat/ChatConversationSidebar/ChatConversationSidebar.vue'

import { useChatViewActions } from '@/features/chat/composables/actions/use-chat-view-actions'
import { useChatViewTranslations } from '@/features/chat/composables/translations/use-chat-view-translations'
import { EVENTS as COMPOSER_EVENTS } from '@/features/chat/composer-config'
import { EVENTS as CONVERSATION_EVENTS } from '@/features/chat/conversation-sidebar-config'
import { EVENTS as SUGGESTION_EVENTS } from '@/features/chat/suggestion-config'

import type { ChatMode } from '@/types/chat'
import { useChatConversations } from '@/features/chat/composables/actions/use-chat-conversation'
import { useWorkspaceConversations } from '@/features/workspace/use-workspace-conversations'
import { workspaceKey } from '@/stores/workspace'

const translations = useChatViewTranslations()

const workspace = inject(workspaceKey, null)
const draft = workspace
  ? computed({
      get: () => workspace.activeConversation?.draft ?? '',
      set: workspace.setDraft,
    })
  : ref('')
const mode = workspace
  ? computed<ChatMode>({
      get: () => workspace.activeConversation?.mode ?? 'plain',
      set: workspace.setMode,
    })
  : ref<ChatMode>('plain')

const defaultConversationTitle = computed(() => translations.value.defaultConversationTitle)

const localConversations = workspace ? null : useChatConversations(defaultConversationTitle)
const { sidebarConversations, activeConversationId, messages, selectConversation } = workspace
  ? useWorkspaceConversations(workspace, defaultConversationTitle)
  : localConversations!
const { submitMessage, selectSuggestion } = useChatViewActions({
  draft,
  mode,
  appendMessage: localConversations?.appendMessage,
  activeConversationId,
  sendMessage: workspace?.sendMessage,
})
</script>

<template>
  <section class="chat-view">
    <ChatConversationSidebar
      :conversations="sidebarConversations"
      :active-id="activeConversationId"
      @[CONVERSATION_EVENTS.open]="selectConversation"
      @[CONVERSATION_EVENTS.new]="workspace?.newConversation()"
    />

    <ChatMain>
      <template #header>
        <ChatHeader />
      </template>

      <template #default>
        <ChatMessages :messages="messages" />

        <ChatSuggestions
          v-if="!messages.length"
          :mode="mode"
          @[SUGGESTION_EVENTS.select]="selectSuggestion"
        />
      </template>

      <template #composer>
        <ChatComposer
          v-model="draft"
          v-model:mode="mode"
          :disabled="workspace?.busyConversationIds.includes(activeConversationId)"
          @[COMPOSER_EVENTS.submit]="submitMessage"
        />
      </template>
    </ChatMain>

    <ChatContextSidebar
      :mode="mode"
      :ready-documents="
        workspace
          ? workspace.state.documents.filter((document) => document.status === 'ready').length
          : 3
      "
      :indexed-chunks="workspace ? workspace.state.chunks.length : 11"
    />
  </section>
</template>

<style scoped lang="scss" src="./ChatView.scss"></style>
