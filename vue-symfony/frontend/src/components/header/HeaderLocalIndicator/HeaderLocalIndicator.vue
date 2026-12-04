<script setup lang="ts">
import styles from './HeaderLocalIndicator.module.scss'

defineProps<{ label: string }>()
</script>

<template>
  <div :class="styles.header_local_indicator">
    <span :class="styles.header_local_indicator__dot" aria-hidden="true"></span>
    <span>{{ label }}</span>
  </div>
</template>
