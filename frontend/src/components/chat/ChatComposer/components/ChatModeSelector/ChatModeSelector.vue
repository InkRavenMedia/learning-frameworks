<script setup lang="ts">
import { useId } from 'vue'

import type { ChatMode } from '@/types/chat'
import { useChatModeSelectorTranslations } from '@/features/chat/composables/translations/use-chat-mode-selector-translations'

withDefaults(
  defineProps<{
    disabled?: boolean
  }>(),
  {
    disabled: false,
  },
)

const selectedMode = defineModel<ChatMode>({ default: 'plain' })
const modeGroupName = `chat-mode-${useId()}`

const translations = useChatModeSelectorTranslations()
</script>

<template>
  <fieldset class="chat-mode-selector" :disabled="disabled">
    <legend class="chat-mode-selector__legend">
      {{ translations.groupLabel }}
    </legend>

    <label
      v-for="modeOption in translations.options"
      :key="modeOption.value"
      class="chat-mode-selector__option"
    >
      <input
        v-model="selectedMode"
        class="chat-mode-selector__input"
        type="radio"
        :name="modeGroupName"
        :value="modeOption.value"
      />

      <span class="chat-mode-selector__label">
        {{ modeOption.label }}
      </span>
    </label>
  </fieldset>
</template>

<style scoped lang="scss" src="./ChatModeSelector.scss"></style>
