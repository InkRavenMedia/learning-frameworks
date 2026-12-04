import { computed } from 'vue'
import { useRouter, type RouteRecordNormalized } from 'vue-router'

import {
  HEADER_TRANSLATION,
  isNavigationRouteMetadata,
  type HeaderTranslationKey,
} from '@/features/header/header-config'
import { useTranslations } from '@/i18n/use-translations'
import type { NavigationItemData } from '@/types/navigation'

export function useHeaderNavigationTranslations() {
  const router = useRouter()
  const { translate } = useTranslations()

  return computed(() => ({
    label: translate(HEADER_TRANSLATION.mainNavigation),
    items: router
      .getRoutes()
      .flatMap((route) => getNavigationItemsForRoute(route, translate))
      .sort((a, b) => a.order - b.order),
  }))
}

function getNavigationItemsForRoute(
  route: RouteRecordNormalized,
  translate: (key: HeaderTranslationKey) => string,
): NavigationItemData[] {
  const navigation = route.meta.navigation

  if (!isNavigationRouteMetadata(navigation) || !route.name) {
    return []
  }

  return [
    {
      name: route.name,
      label: translate(navigation.translationKey),
      order: navigation.order,
    },
  ]
}
