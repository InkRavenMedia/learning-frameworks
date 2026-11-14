<script setup lang="ts">
import { ref, type ButtonHTMLAttributes } from 'vue'

import type { ButtonVariant } from '@/features/generic/button-config'

withDefaults(
  defineProps<{
    variant?: ButtonVariant
    type?: ButtonHTMLAttributes['type']
    action?: (event: MouseEvent) => void
    disabled?: boolean
  }>(),
  { type: 'button' },
)

const button = ref<HTMLButtonElement | null>(null)

function focus() {
  button.value?.focus()
}

defineExpose({ focus })
</script>

<template>
  <button
    ref="button"
    :type="type"
    :class="variant ? ['base-button', `base-button--${variant}`] : undefined"
    :disabled="disabled"
    @click="action"
  >
    <slot />
  </button>
</template>

<style scoped lang="scss" src="./BaseButton.scss"></style>
