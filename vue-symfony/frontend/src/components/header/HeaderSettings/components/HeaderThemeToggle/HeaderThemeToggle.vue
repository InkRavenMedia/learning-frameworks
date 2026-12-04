<script setup lang="ts">
import { Moon, Sun } from '@lucide/vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import { useTheme } from '@/features/theme/use-theme'

import styles from './HeaderThemeToggle.module.scss'

defineProps<{
  label: string
  switchToLightLabel: string
  switchToDarkLabel: string
}>()

const { theme, toggleTheme } = useTheme()
</script>

<template>
  <BaseButton
    role="switch"
    :class="styles.header_theme_toggle"
    :aria-checked="theme === 'dark'"
    :aria-label="label"
    :title="theme === 'dark' ? switchToLightLabel : switchToDarkLabel"
    :action="toggleTheme"
  >
    <Sun v-if="theme === 'dark'" :class="styles.header_theme_toggle__icon" aria-hidden="true" />
    <Moon v-else :class="styles.header_theme_toggle__icon" aria-hidden="true" />
  </BaseButton>
</template>
