<script setup lang="ts">
import { Plus } from '@lucide/vue'
import { toRef } from 'vue'

import { useChatHeaderTranslations } from '@/features/chat/composables/translations/use-chat-header-translations'

const props = defineProps<{
  modelLabel?: string
}>()

const translations = useChatHeaderTranslations(toRef(props, 'modelLabel'))
</script>

<template>
  <header class="chat-header">
    <div class="chat-header__eyebrow">
      <Plus class="chat-header__cross" aria-hidden="true" />

      <span>{{ translations.conversationLabel }}</span>
    </div>

    <div class="chat-header__model">
      <span class="chat-header__status-dot" aria-hidden="true"></span>

      <span>{{ translations.modelLabel }}</span>
    </div>
  </header>
</template>

<style scoped lang="scss" src="./ChatHeader.scss"></style>
