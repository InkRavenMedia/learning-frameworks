<script setup lang="ts">
import { HEADER_TRANSLATION } from '@/features/header/header-config'
import { useTranslations } from '@/i18n/use-translations'

const { translate } = useTranslations()
</script>

<template>
  <div class="header-local-indicator">
    <span class="header-local-indicator__dot" aria-hidden="true"></span>
    <span>{{ translate(HEADER_TRANSLATION.localOnly) }}</span>
  </div>
</template>

<style scoped lang="scss" src="./HeaderLocalIndicator.scss"></style>
