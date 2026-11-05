<script setup lang="ts">
import { computed } from 'vue'

import { HEADER_EVENTS } from '@/features/header/header-config'
import type { NavigationItemData } from '@/types/navigation'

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
    class="header-navigation-item"
    :class="{ 'header-navigation-item--vertical': vertical }"
    @click="$emit(HEADER_EVENTS.navigate)"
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
