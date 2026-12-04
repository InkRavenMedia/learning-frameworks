<script setup lang="ts">
import { useHeaderSettingsTranslations } from '../../header-settings.functions'
import styles from './HeaderLocalIndicator.module.scss'

const translations = useHeaderSettingsTranslations()
</script>

<template>
  <div :class="styles.header_local_indicator">
    <span :class="styles.header_local_indicator__dot" aria-hidden="true"></span>
    <span>{{ translations.localOnly }}</span>
  </div>
</template>
