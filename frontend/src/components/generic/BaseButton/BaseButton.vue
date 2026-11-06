<script setup lang="ts">
import { ref } from 'vue'

import type { ButtonVariant } from '@/features/generic/button-config'

defineProps<{
  variant: ButtonVariant
  action?: (event: MouseEvent) => void
  disabled?: boolean
}>()

const button = ref<HTMLButtonElement | null>(null)

function focus() {
  button.value?.focus()
}

defineExpose({ focus })
</script>

<template>
  <button
    ref="button"
    type="button"
    class="base-button"
    :class="`base-button--${variant}`"
    :disabled="disabled"
    @click="action"
  >
    <slot />
  </button>
</template>

<style scoped lang="scss" src="./BaseButton.scss"></style>
