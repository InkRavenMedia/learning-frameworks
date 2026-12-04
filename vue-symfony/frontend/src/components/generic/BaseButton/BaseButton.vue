<script setup lang="ts">
import { computed, ref, type ButtonHTMLAttributes } from 'vue'

import { ButtonVariant } from './button-config'
import styles from './BaseButton.module.scss'

const variantStyles = {
  [ButtonVariant.Primary]: styles.base_button__primary,
  [ButtonVariant.Secondary]: styles.base_button__secondary,
  [ButtonVariant.Danger]: styles.base_button__danger,
  [ButtonVariant.Icon]: styles.base_button__icon,
}

const props = withDefaults(
  defineProps<{
    variant?: ButtonVariant
    type?: ButtonHTMLAttributes['type']
    action?: (event: MouseEvent) => void
    disabled?: boolean
  }>(),
  { type: 'button' },
)

const button = ref<HTMLButtonElement | null>(null)
const variantClasses = computed(() => {
  if (props.variant) {
    return [styles.base_button, variantStyles[props.variant]]
  }
  return undefined
})

function focus() {
  button.value?.focus()
}

defineExpose({ focus })
</script>

<template>
  <button
    ref="button"
    :type="type"
    :class="variantClasses"
    :disabled="disabled"
    @click="action"
  >
    <slot />
  </button>
</template>
