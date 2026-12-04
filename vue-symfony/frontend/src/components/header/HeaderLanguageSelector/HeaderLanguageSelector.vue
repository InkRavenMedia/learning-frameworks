<script setup lang="ts">
import { Languages } from '@lucide/vue'

import BaseSelect from '@/components/generic/BaseSelect/BaseSelect.vue'

import { useHeaderLanguageSelector } from './header-language-selector.functions'

const { selectedLocale, translations } = useHeaderLanguageSelector()
</script>

<template>
  <BaseSelect
    v-model="selectedLocale"
    class="header-language-selector"
    :options="translations.options"
    :label="translations.label"
    :icon="Languages"
  />
</template>

<style scoped lang="scss" src="./HeaderLanguageSelector.scss"></style>
