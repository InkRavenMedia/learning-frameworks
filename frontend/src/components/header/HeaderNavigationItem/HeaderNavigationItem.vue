<script setup lang="ts">
import { computed } from 'vue'

import type { NavigationItemData } from '@/types/navigation'

const props = defineProps<{
  item: NavigationItemData
  vertical?: boolean
}>()

defineEmits<{ navigate: [] }>()

const number = computed(() => String(props.item.order).padStart(2, '0'))
</script>

<template>
  <RouterLink
    :to="{ name: item.name }"
    class="header-navigation-item"
    :class="{ 'header-navigation-item--vertical': vertical }"
    @click="$emit('navigate')"
  >
    <span class="header-navigation-number">
      {{ number }}
    </span>

    <span class="header-navigation-label">
      {{ item.label }}
    </span>
  </RouterLink>
</template>

<style scoped lang="scss" src="./HeaderNavigationItem.scss"></style>
