<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { toRef } from 'vue'

import { useChatSuggestionsTranslations } from '@/features/chat/composables/translations/use-chat-suggestions-translations'
import { EVENTS } from '@/features/chat/suggestion-config'

import type { ChatMode } from '@/types/chat'

const props = defineProps<{
  mode: ChatMode
}>()

defineEmits<{
  select: [question: string]
}>()

const mode = toRef(props, 'mode')
const translations = useChatSuggestionsTranslations(mode)
</script>

<template>
  <div class="chat-suggestions" role="group" :aria-label="translations.groupLabel">
    <button
      v-for="(suggestion, index) in translations.suggestions"
      :key="suggestion.translationKey"
      type="button"
      class="chat-suggestions__item"
      @click="$emit(EVENTS.select, suggestion.question)"
    >
      <span class="chat-suggestions__content">
        <span class="chat-suggestions__number"> 0{{ index + 1 }} </span>
        {{ suggestion.question }}
      </span>
      <ArrowUpRight class="chat-suggestions__icon" aria-hidden="true" />
    </button>
  </div>
</template>

<style scoped lang="scss" src="./ChatSuggestions.scss"></style>
