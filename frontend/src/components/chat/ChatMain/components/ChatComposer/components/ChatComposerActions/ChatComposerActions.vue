<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'

defineProps<{
  disabled: boolean
  keyboardHint: string
  sendButtonLabel: string
}>()
</script>

<template>
  <div class="chat-composer__bottom">
    <span class="chat-composer__hint">
      {{ keyboardHint }}
    </span>

    <BaseButton type="submit" class="chat-composer__send" :disabled="disabled">
      {{ sendButtonLabel }}
      <ArrowUpRight class="chat-composer__send-icon" aria-hidden="true" />
    </BaseButton>
  </div>
</template>

<style scoped lang="scss" src="./ChatComposerActions.scss"></style>
