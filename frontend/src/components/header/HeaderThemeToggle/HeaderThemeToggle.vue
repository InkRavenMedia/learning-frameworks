<script setup lang="ts">
import { Moon, Sun } from '@lucide/vue'

import { HEADER_TRANSLATION } from '@/features/header/header-config'
import { useTheme } from '@/features/theme/use-theme'
import { useTranslations } from '@/i18n/use-translations'

const { theme, toggleTheme } = useTheme()
const { translate } = useTranslations()
</script>

<template>
  <button
    type="button"
    role="switch"
    class="header-theme-toggle"
    :aria-checked="theme === 'dark'"
    :aria-label="translate(HEADER_TRANSLATION.darkMode)"
    :title="
      translate(
        theme === 'dark' ? HEADER_TRANSLATION.switchToLight : HEADER_TRANSLATION.switchToDark,
      )
    "
    @click="toggleTheme"
  >
    <Sun v-if="theme === 'dark'" class="header-theme-toggle__icon" aria-hidden="true" />
    <Moon v-else class="header-theme-toggle__icon" aria-hidden="true" />
  </button>
</template>

<style scoped lang="scss" src="./HeaderThemeToggle.scss"></style>
