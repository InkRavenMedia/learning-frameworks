<script setup lang="ts">
import { PanelLeft } from '@lucide/vue'
import { computed, nextTick, ref, shallowRef } from 'vue'

import ChatContextSidebar from '@/components/chat/ChatContextSidebar/ChatContextSidebar.vue'
import ChatConversationSidebar from '@/components/chat/ChatConversationSidebar/ChatConversationSidebar.vue'
import BaseDialog from '@/components/generic/BaseDialog/BaseDialog.vue'
import ChatMain from '@/components/chat/ChatMain/ChatMain.vue'
import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import { useChatViewTranslations } from '@/features/chat/composables/translations/use-chat-view-translations'
import { ButtonVariant } from '@/components/generic/BaseButton/button-config'
import { useWorkspaceConversations } from '@/features/workspace/use-workspace-conversations'
import {
  MAX_CONVERSATIONS,
  MAX_CONVERSATION_TITLE_LENGTH,
} from '@/features/workspace/workspace-config'
import { MODAL_NAME, useModalStore } from '@/stores/modals'
import { useWorkspaceStore } from '@/stores/workspace'
import type { ChatConversation, ChatMode } from '@/types/chat'

const translations = useChatViewTranslations()
const workspace = useWorkspaceStore()
const modals = useModalStore()
const draft = computed({
  get: () => workspace.activeConversation?.draft ?? '',
  set: workspace.setDraft,
})
const mode = computed<ChatMode>({
  get: () => workspace.activeConversation?.mode ?? 'plain',
  set: workspace.setMode,
})
const { sidebarConversations, activeConversationId, messages, selectConversation } =
  useWorkspaceConversations(
    workspace,
    computed(() => translations.value.defaultConversationTitle),
  )
const readyDocuments = computed(
  () => workspace.state.documents.filter((document) => document.status === 'ready').length,
)
const indexedChunks = computed(() => workspace.state.chunks.length)

const historyOpen = ref(false)
const createRejected = ref(false)
const conversationLimitMessage = computed(() =>
  createRejected.value && sidebarConversations.value.length >= MAX_CONVERSATIONS
    ? translations.value.conversationLimit
    : undefined,
)
const edit = shallowRef<{ action: 'rename' | 'delete'; conversation: ChatConversation }>()
const titleDraft = ref('')

function createConversation() {
  createRejected.value = !workspace.newConversation()
  if (!createRejected.value) historyOpen.value = false
}

function openConversation(id: string) {
  if (selectConversation(id)) historyOpen.value = false
}

function editConversation(action: 'rename' | 'delete') {
  const conversation = sidebarConversations.value.find(
    ({ id }) => id === activeConversationId.value,
  )
  if (!conversation) return
  titleDraft.value = conversation.title
  edit.value = { action, conversation }
}

function closeEdit() {
  edit.value = undefined
}

function confirmRename() {
  if (edit.value && workspace.renameConversation(edit.value.conversation.id, titleDraft.value)) {
    closeEdit()
  }
}

function confirmDelete() {
  if (!edit.value) return
  workspace.deleteConversation(edit.value.conversation.id)
  closeEdit()
}

async function openWorkspace() {
  if (historyOpen.value) {
    historyOpen.value = false
    await nextTick()
  }
  modals.open(MODAL_NAME.workspace)
}
</script>

<template>
  <section class="chat-view">
    <ChatConversationSidebar
      class="chat-view__desktop-history"
      :conversations="sidebarConversations"
      :active-id="activeConversationId"
      :limit-message="conversationLimitMessage"
      @open="openConversation"
      @new="createConversation"
      @rename="editConversation('rename')"
      @delete="editConversation('delete')"
      @workspace="openWorkspace"
    />

    <div class="chat-view__mobile-tools">
      <BaseButton
        class="chat-view__history-trigger"
        :variant="ButtonVariant.Secondary"
        aria-haspopup="dialog"
        :aria-expanded="historyOpen"
        :aria-controls="historyOpen ? 'chat-history' : undefined"
        :action="() => (historyOpen = true)"
      >
        <PanelLeft aria-hidden="true" />
        {{ translations.history }}
      </BaseButton>
    </div>

    <ChatMain
      v-model="draft"
      v-model:mode="mode"
      :messages="messages"
      :active-conversation-id="activeConversationId"
      :disabled="workspace.busyConversationIds.includes(activeConversationId)"
      :send-message="workspace.sendMessage"
    />

    <ChatContextSidebar
      :mode="mode"
      :ready-documents="readyDocuments"
      :indexed-chunks="indexedChunks"
    />

    <BaseDialog
      v-if="historyOpen"
      id="chat-history"
      :title="translations.history"
      :close-label="translations.close"
      @close="historyOpen = false"
    >
      <ChatConversationSidebar
        class="chat-view__mobile-history"
        :conversations="sidebarConversations"
        :active-id="activeConversationId"
        :limit-message="conversationLimitMessage"
        @open="openConversation"
        @new="createConversation"
        @rename="editConversation('rename')"
        @delete="editConversation('delete')"
        @workspace="openWorkspace"
      />
    </BaseDialog>

    <BaseDialog
      v-if="edit"
      :title="edit.action === 'rename' ? translations.rename : translations.delete"
      :close-label="translations.cancel"
      @close="closeEdit"
    >
      <form
        v-if="edit.action === 'rename'"
        class="chat-view__rename"
        @submit.prevent="confirmRename"
      >
        <label for="chat-conversation-title">{{ translations.conversationName }}</label>
        <input
          id="chat-conversation-title"
          v-model="titleDraft"
          :maxlength="MAX_CONVERSATION_TITLE_LENGTH"
          required
          autofocus
        />
        <BaseButton type="submit" :variant="ButtonVariant.Primary" :disabled="!titleDraft.trim()">
          {{ translations.save }}
        </BaseButton>
      </form>
      <template v-else>
        <p class="chat-view__delete-description">
          {{ translations.deleteDescription(edit.conversation.title) }}
        </p>
        <BaseButton :variant="ButtonVariant.Danger" :action="confirmDelete">
          {{ translations.delete }}
        </BaseButton>
      </template>
    </BaseDialog>
  </section>
</template>

<style scoped lang="scss" src="./ChatView.scss"></style>
