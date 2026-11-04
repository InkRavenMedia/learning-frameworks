<script setup lang="ts">
import { Info } from '@lucide/vue'
import { toRef } from 'vue'

import { useChatContextNoticeTranslations } from '@/features/chat/composables/translations/use-chat-context-notice-translations'

import type { ChatMode } from '@/types/chat'

const props = defineProps<{
  mode: ChatMode
}>()

const translations = useChatContextNoticeTranslations(toRef(props, 'mode'))
</script>

<template>
  <div class="chat-context-sidebar__notice">
    <div class="chat-context-sidebar__notice-title">
      <Info class="chat-context-sidebar__notice-icon" aria-hidden="true" />
      {{ translations.title }}
    </div>

    <p>
      {{ translations.notice }}
    </p>
  </div>
</template>

<style scoped lang="scss" src="./ChatContextNotice.scss"></style>
