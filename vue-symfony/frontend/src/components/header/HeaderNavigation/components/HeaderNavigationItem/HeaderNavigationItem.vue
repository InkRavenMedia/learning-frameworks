<script setup lang="ts">
import { computed } from 'vue'

import { HEADER_EVENTS } from '@/features/header/header-config'
import type { NavigationItemData } from '@/types/navigation'

import styles from './HeaderNavigationItem.module.scss'

const props = defineProps<{
  item: NavigationItemData
  vertical?: boolean
}>()

defineEmits([HEADER_EVENTS.navigate])

const number = computed(() => String(props.item.order).padStart(2, '0'))
</script>

<template>
  <RouterLink
    :to="{ name: item.name }"
    :class="[styles.header_navigation_item, vertical && styles.header_navigation_item__vertical]"
    @click="$emit(HEADER_EVENTS.navigate)"
  >
    <span :class="styles.header_navigation_number">
      {{ number }}
    </span>

    <span :class="styles.header_navigation_label">
      {{ item.label }}
    </span>
  </RouterLink>
</template>
