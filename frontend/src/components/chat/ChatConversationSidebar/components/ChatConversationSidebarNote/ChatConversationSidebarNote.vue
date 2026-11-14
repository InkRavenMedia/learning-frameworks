<script setup lang="ts">
import { ArrowUpRight, LockKeyhole } from '@lucide/vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import { useChatConversationSidebarNoteTranslations } from '@/features/chat/composables/translations/use-chat-conversation-sidebar-note-translations'

const translations = useChatConversationSidebarNoteTranslations()
const emit = defineEmits<{ workspace: [] }>()
</script>

<template>
  <div class="chat-conversation-sidebar__note">
    <LockKeyhole class="chat-conversation-sidebar__lock-icon" aria-hidden="true" />

    <div class="chat-conversation-sidebar__eyebrow">{{ translations.eyebrow }}</div>

    <p>{{ translations.description }}</p>

    <BaseButton :action="() => emit('workspace')">
      {{ translations.workspaceAndBackups }}
      <ArrowUpRight class="chat-conversation-sidebar__link-icon" aria-hidden="true" />
    </BaseButton>
  </div>
</template>

<style scoped lang="scss" src="./ChatConversationSidebarNote.scss"></style>
