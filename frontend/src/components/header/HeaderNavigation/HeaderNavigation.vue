<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'

import { getNavigationItemsForRoute } from '@/features/header/get-navigation-items-for-route'
import { HEADER_EVENTS, HEADER_TRANSLATION } from '@/features/header/header-config'
import { useTranslations } from '@/i18n/use-translations'

import HeaderNavigationItem from './components/HeaderNavigationItem/HeaderNavigationItem.vue'
import type { NavigationItemData } from '@/types/navigation'

withDefaults(defineProps<{ orientation?: 'horizontal' | 'vertical' }>(), {
  orientation: 'horizontal',
})
defineEmits([HEADER_EVENTS.navigate])

const router = useRouter()
const { translate } = useTranslations()

const navigationItems = computed<NavigationItemData[]>(() =>
  router
    .getRoutes()
    .flatMap((route) => getNavigationItemsForRoute(route, translate))
    .sort((a, b) => a.order - b.order),
)
</script>

<template>
  <nav
    class="header-navigation"
    :class="{ 'header-navigation--vertical': orientation === 'vertical' }"
    :aria-label="translate(HEADER_TRANSLATION.mainNavigation)"
  >
    <HeaderNavigationItem
      v-for="item in navigationItems"
      :key="item.name"
      :item="item"
      :vertical="orientation === 'vertical'"
      @[HEADER_EVENTS.navigate]="$emit(HEADER_EVENTS.navigate)"
    />
  </nav>
</template>

<style scoped lang="scss" src="./HeaderNavigation.scss"></style>
