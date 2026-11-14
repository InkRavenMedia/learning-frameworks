<script setup lang="ts">
import { computed } from 'vue'

import HeaderLanguageSelector from '@/components/header/HeaderLanguageSelector/HeaderLanguageSelector.vue'
import HeaderLocalIndicator from '@/components/header/HeaderLocalIndicator/HeaderLocalIndicator.vue'
import HeaderThemeToggle from '@/components/header/HeaderThemeToggle/HeaderThemeToggle.vue'
import HeaderWorkspaceTrigger from '@/components/header/HeaderWorkspaceTrigger/HeaderWorkspaceTrigger.vue'
import { HEADER_EVENTS } from '@/features/header/header-config'
import { useHeaderSettingsTranslations } from '@/features/header/use-header-settings-translations'

defineProps<{ stacked?: boolean }>()
const emit = defineEmits([HEADER_EVENTS.openWorkspaceSettings])

const translations = useHeaderSettingsTranslations()

const settings = computed(() => [
  {
    key: 'workspace',
    control: HeaderWorkspaceTrigger,
    label: translations.value.workspace,
    props: { label: translations.value.workspaceSettings },
    listeners: {
      [HEADER_EVENTS.openWorkspaceSettings]: () => emit(HEADER_EVENTS.openWorkspaceSettings),
    },
  },
  { key: 'language', control: HeaderLanguageSelector, label: translations.value.language },
  {
    key: 'theme',
    control: HeaderThemeToggle,
    label: translations.value.darkMode,
    props: {
      label: translations.value.darkMode,
      switchToLightLabel: translations.value.switchToLight,
      switchToDarkLabel: translations.value.switchToDark,
    },
  },
])
</script>

<template>
  <component
    :is="stacked ? 'section' : 'div'"
    class="header-settings"
    :class="{ 'header-settings--stacked': stacked }"
    :aria-label="stacked ? translations.preferences : undefined"
  >
    <h2 v-if="stacked" class="header-settings__heading">{{ translations.preferences }}</h2>
    <HeaderLocalIndicator class="header-settings__status" :label="translations.localOnly" />
    <div v-for="setting in settings" :key="setting.key" class="header-settings__setting">
      <span v-if="stacked">{{ setting.label }}</span>
      <component
        :is="setting.control"
        v-bind="setting.props ?? {}"
        v-on="setting.listeners ?? {}"
      />
    </div>
  </component>
</template>

<style scoped lang="scss" src="./HeaderSettings.scss"></style>
