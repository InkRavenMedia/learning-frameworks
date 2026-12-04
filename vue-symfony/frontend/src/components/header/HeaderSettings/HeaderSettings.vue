<script setup lang="ts">
import { HEADER_EVENTS } from '@/features/header/header-config'
import { useHeaderSettingsTranslations } from '@/features/header/use-header-settings-translations'

import HeaderLanguageSelector from './components/HeaderLanguageSelector/HeaderLanguageSelector.vue'
import HeaderLocalIndicator from './components/HeaderLocalIndicator/HeaderLocalIndicator.vue'
import HeaderThemeToggle from './components/HeaderThemeToggle/HeaderThemeToggle.vue'
import HeaderWorkspaceTrigger from './components/HeaderWorkspaceTrigger/HeaderWorkspaceTrigger.vue'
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
    <HeaderLocalIndicator :class="styles.header_settings__status" :label="translations.localOnly" />

    <div :class="styles.header_settings__setting">
      <span v-if="stacked">{{ translations.workspace }}</span>
      <HeaderWorkspaceTrigger
        :label="translations.workspaceSettings"
        @[HEADER_EVENTS.openWorkspaceSettings]="emit(HEADER_EVENTS.openWorkspaceSettings)"
      />
    </div>

    <div :class="styles.header_settings__setting">
      <span v-if="stacked">{{ translations.language }}</span>
      <HeaderLanguageSelector />
    </div>

    <div :class="styles.header_settings__setting">
      <span v-if="stacked">{{ translations.darkMode }}</span>
      <HeaderThemeToggle
        :label="translations.darkMode"
        :switch-to-light-label="translations.switchToLight"
        :switch-to-dark-label="translations.switchToDark"
      />
    </div>
  </component>
</template>
