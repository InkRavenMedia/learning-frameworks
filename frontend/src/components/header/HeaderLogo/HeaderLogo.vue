<script setup lang="ts">
import { RouterLink } from 'vue-router'

defineProps<{ label: string }>()
</script>

<template>
  <RouterLink :to="{ name: 'chat' }" class="header-logo" :aria-label="label">
    <span class="header-logo__symbol" aria-hidden="true">
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.4"
      >
        <path d="M12 2v20M2 12h20M5 5l14 14M5 19 19 5" />
      </svg>
    </span>

    <span class="header-logo__word">AI<span class="header-logo__slash">/</span>Lab</span>
  </RouterLink>
</template>

<style scoped lang="scss" src="./HeaderLogo.scss"></style>
