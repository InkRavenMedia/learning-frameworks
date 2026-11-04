<script setup lang="ts">
import { Languages } from '@lucide/vue'

import BaseSelect from '@/components/generic/BaseSelect/BaseSelect.vue'
import { useHeaderLanguageSelector } from '@/features/header/use-header-language-selector'

const { selectedLocale, translations } = useHeaderLanguageSelector()
</script>

<template>
  <BaseSelect
    v-model="selectedLocale"
    class="header-language-selector"
    :options="translations.options"
    :label="translations.label"
  >
    <template #icon>
      <Languages class="header-language-selector__icon" aria-hidden="true" />
    </template>
  </BaseSelect>
</template>

<style scoped lang="scss" src="./HeaderLanguageSelector.scss"></style>
