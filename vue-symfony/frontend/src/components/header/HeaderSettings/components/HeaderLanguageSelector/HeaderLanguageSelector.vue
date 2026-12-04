<script setup lang="ts">
import { Languages } from '@lucide/vue'

import BaseSelect from '@/components/generic/BaseSelect/BaseSelect.vue'

import { useHeaderLanguageSelector } from './header-language-selector.functions'
import styles from './HeaderLanguageSelector.module.scss'

const { selectedLocale, translations } = useHeaderLanguageSelector()
</script>

<template>
  <BaseSelect
    v-model="selectedLocale"
    :class="styles.header_language_selector"
    :options="translations.options"
    :label="translations.label"
    :icon="Languages"
  />
</template>
