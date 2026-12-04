<script setup lang="ts">
import { Moon, Sun } from '@lucide/vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import { useTheme } from '@/features/theme/use-theme'

import { useHeaderSettingsTranslations } from '../../header-settings.functions'
import styles from './HeaderThemeToggle.module.scss'

const translations = useHeaderSettingsTranslations()
const { theme, toggleTheme } = useTheme()
</script>

<template>
  <BaseButton
    role="switch"
    :class="styles.header_theme_toggle"
    :aria-checked="theme === 'dark'"
    :aria-label="translations.darkMode"
    :title="theme === 'dark' ? translations.switchToLight : translations.switchToDark"
    :action="toggleTheme"
  >
    <Sun v-if="theme === 'dark'" :class="styles.header_theme_toggle__icon" aria-hidden="true" />
    <Moon v-else :class="styles.header_theme_toggle__icon" aria-hidden="true" />
  </BaseButton>
</template>
