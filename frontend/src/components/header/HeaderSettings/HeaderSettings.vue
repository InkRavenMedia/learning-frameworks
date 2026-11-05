<script setup lang="ts">
import { computed } from 'vue'

import HeaderLanguageSelector from '@/components/header/HeaderLanguageSelector/HeaderLanguageSelector.vue'
import HeaderLocalIndicator from '@/components/header/HeaderLocalIndicator/HeaderLocalIndicator.vue'
import HeaderThemeToggle from '@/components/header/HeaderThemeToggle/HeaderThemeToggle.vue'
import HeaderWorkspaceTrigger from '@/components/header/HeaderWorkspaceTrigger/HeaderWorkspaceTrigger.vue'
import { HEADER_EVENTS, HEADER_TRANSLATION } from '@/features/header/header-config'
import { useTranslations } from '@/i18n/use-translations'

defineProps<{ stacked?: boolean }>()
const emit = defineEmits([HEADER_EVENTS.openWorkspaceSettings])

const { translate } = useTranslations()
const preferencesLabel = computed(() => translate(HEADER_TRANSLATION.preferences))

const settings = [
  {
    control: HeaderWorkspaceTrigger,
    translationKey: HEADER_TRANSLATION.workspace,
    listeners: {
      [HEADER_EVENTS.openWorkspaceSettings]: () => emit(HEADER_EVENTS.openWorkspaceSettings),
    },
  },
  { control: HeaderLanguageSelector, translationKey: HEADER_TRANSLATION.language },
  { control: HeaderThemeToggle, translationKey: HEADER_TRANSLATION.darkMode },
]
</script>

<template>
  <component
    :is="stacked ? 'section' : 'div'"
    class="header-settings"
    :class="{ 'header-settings--stacked': stacked }"
    :aria-label="stacked ? preferencesLabel : undefined"
  >
    <h2 v-if="stacked" class="header-settings__heading">{{ preferencesLabel }}</h2>
    <HeaderLocalIndicator class="header-settings__status" />
    <div v-for="setting in settings" :key="setting.translationKey" class="header-settings__setting">
      <span v-if="stacked">{{ translate(setting.translationKey) }}</span>
      <component :is="setting.control" v-on="setting.listeners ?? {}" />
    </div>
  </component>
</template>

<style scoped lang="scss" src="./HeaderSettings.scss"></style>
