<script setup lang="ts">
import { toRef, useId } from 'vue'

import ChatComposerActions from './components/ChatComposerActions/ChatComposerActions.vue'
import ChatComposerDisclaimer from './components/ChatComposerDisclaimer/ChatComposerDisclaimer.vue'
import ChatModeSelector from './components/ChatModeSelector/ChatModeSelector.vue'
import { useChatComposerSubmission } from '@/features/chat/composables/actions/use-chat-composer-submission'
import { useChatComposerTranslations } from '@/features/chat/composables/translations/use-chat-composer-translations'
import { EVENTS } from '@/features/chat/composer-config'

import type { ChatMode } from '@/types/chat'

const props = withDefaults(
  defineProps<{
    disabled?: boolean
  }>(),
  {
    disabled: false,
  },
)

const draft = defineModel<string>({ default: '' })
const mode = defineModel<ChatMode>('mode', { default: 'plain' })
const inputId = `chat-input-${useId()}`

const emit = defineEmits<{
  submit: []
}>()

const translations = useChatComposerTranslations(mode)
const { canSubmit, submit, submitOnEnter } = useChatComposerSubmission({
  draft,
  disabled: toRef(props, 'disabled'),
  onSubmit: () => emit(EVENTS.submit),
})
</script>

<template>
  <form class="chat-composer" :aria-label="translations.composerLabel" @submit.prevent="submit">
    <div class="chat-composer__box">
      <ChatModeSelector v-model="mode" :disabled="props.disabled" />

      <label :for="inputId" class="chat-composer__label">
        {{ translations.messageLabel }}
      </label>

      <textarea
        :id="inputId"
        v-model="draft"
        class="chat-composer__input"
        name="message"
        autocomplete="off"
        :placeholder="translations.placeholder"
        :disabled="props.disabled"
        maxlength="20000"
        rows="2"
        @keydown.enter.exact="submitOnEnter"
      ></textarea>

      <ChatComposerActions
        :disabled="!canSubmit"
        :keyboard-hint="translations.keyboardHint"
        :send-button-label="translations.sendButtonLabel"
      />
    </div>

    <ChatComposerDisclaimer
      :model-disclaimer="translations.modelDisclaimer"
      :privacy-disclaimer="translations.privacyDisclaimer"
    />
  </form>
</template>

<style scoped lang="scss" src="./ChatComposer.scss"></style>
