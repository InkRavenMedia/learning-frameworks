<script setup lang="ts">
import { HEADER_EVENTS } from '@/features/header/header-config'

import HeaderLanguageSelector from './components/HeaderLanguageSelector/HeaderLanguageSelector.vue'
import HeaderLocalIndicator from './components/HeaderLocalIndicator/HeaderLocalIndicator.vue'
import HeaderThemeToggle from './components/HeaderThemeToggle/HeaderThemeToggle.vue'
import HeaderWorkspaceTrigger from './components/HeaderWorkspaceTrigger/HeaderWorkspaceTrigger.vue'
import { useHeaderSettingsTranslations } from './header-settings.functions'
import styles from './HeaderSettings.module.scss'

defineProps<{ stacked?: boolean }>()
const emit = defineEmits([HEADER_EVENTS.openWorkspaceSettings])

const translations = useHeaderSettingsTranslations()
</script>

<template>
  <component
    :is="stacked ? 'section' : 'div'"
    :class="[styles.header_settings, stacked && styles.header_settings__stacked]"
    :aria-label="stacked ? translations.preferences : undefined"
  >
    <h2 v-if="stacked" :class="styles.header_settings__heading">{{ translations.preferences }}</h2>
    <HeaderLocalIndicator :class="styles.header_settings__status" />

    <div :class="styles.header_settings__setting">
      <span v-if="stacked">{{ translations.workspace }}</span>
      <HeaderWorkspaceTrigger
        @[HEADER_EVENTS.openWorkspaceSettings]="emit(HEADER_EVENTS.openWorkspaceSettings)"
      />
    </div>

    <div :class="styles.header_settings__setting">
      <span v-if="stacked">{{ translations.language }}</span>
      <HeaderLanguageSelector />
    </div>

    <div :class="styles.header_settings__setting">
      <span v-if="stacked">{{ translations.darkMode }}</span>
      <HeaderThemeToggle />
    </div>
  </component>
</template>
