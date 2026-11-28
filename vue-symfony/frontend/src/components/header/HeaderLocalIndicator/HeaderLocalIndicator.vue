<script setup lang="ts">
defineProps<{ label: string }>()
</script>

<template>
  <div class="header-local-indicator">
    <span class="header-local-indicator__dot" aria-hidden="true"></span>
    <span>{{ label }}</span>
  </div>
</template>

<style scoped lang="scss" src="./HeaderLocalIndicator.scss"></style>
