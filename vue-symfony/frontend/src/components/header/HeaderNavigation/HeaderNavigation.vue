<script setup lang="ts">
import { computed } from 'vue'

import {
  HEADER_EVENTS,
  NAVIGATION_ORIENTATION,
  type NavigationOrientation,
} from '@/features/header/header-config'
import { useHeaderNavigationTranslations } from '@/features/header/use-header-navigation-translations'

import HeaderNavigationItem from './components/HeaderNavigationItem/HeaderNavigationItem.vue'

const props = withDefaults(defineProps<{ orientation?: NavigationOrientation }>(), {
  orientation: NAVIGATION_ORIENTATION.horizontal,
})
defineEmits([HEADER_EVENTS.navigate])

const translations = useHeaderNavigationTranslations()
const isVertical = computed(() => props.orientation === NAVIGATION_ORIENTATION.vertical)
</script>

<template>
  <nav
    class="header-navigation"
    :class="{ 'header-navigation--vertical': isVertical }"
    :aria-label="translations.label"
  >
    <HeaderNavigationItem
      v-for="item in translations.items"
      :key="item.name"
      :item="item"
      :vertical="isVertical"
      @[HEADER_EVENTS.navigate]="$emit(HEADER_EVENTS.navigate)"
    />
  </nav>
</template>

<style scoped lang="scss" src="./HeaderNavigation.scss"></style>
