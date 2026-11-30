<script setup lang="ts">
import { RouterLink } from 'vue-router'

import { displayName } from '@/package.json'

import styles from './HeaderLogo.module.scss'

defineProps<{ label: string }>()

const [brandPrefix, ...brandWords] = displayName.split(' ')
const brandSuffix = brandWords.join(' ')
</script>

<template>
  <RouterLink :to="{ name: 'chat' }" :class="styles.header_logo" :aria-label="label">
    <span :class="styles.header_logo__symbol" aria-hidden="true">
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

    <span :class="styles.header_logo__word">
      <span>{{ brandPrefix }}</span>
      <template v-if="brandSuffix">
        <span :class="styles.header_logo__slash">/</span>
        <span>{{ brandSuffix }}</span>
      </template>
    </span>
  </RouterLink>
</template>
