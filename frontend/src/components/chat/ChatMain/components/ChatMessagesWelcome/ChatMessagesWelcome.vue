<script setup lang="ts">
import { Plus } from '@lucide/vue'

import { useChatMessagesWelcomeTranslations } from '@/features/chat/composables/translations/use-chat-messages-welcome-translations'

const translations = useChatMessagesWelcomeTranslations()
</script>

<template>
  <div class="chat-messages__welcome">
    <h2>
      {{ translations.heading }}<br />
      <span>{{ translations.headingEmphasis }}</span>
    </h2>

    <div class="chat-messages__art" aria-hidden="true">
      <span class="chat-messages__coordinate">
        {{ translations.figureLabel }}
      </span>

      <span class="chat-messages__orbital"></span>
      <Plus class="chat-messages__art-cross" aria-hidden="true" />
    </div>

    <p class="chat-messages__description">
      {{ translations.introduction }}<br />
      {{ translations.capabilities }}<br />
      {{ translations.conclusion }}
    </p>
  </div>
</template>

<style scoped lang="scss" src="./ChatMessagesWelcome.scss"></style>
