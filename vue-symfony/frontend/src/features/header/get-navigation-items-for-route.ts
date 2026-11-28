import type { RouteRecordNormalized } from 'vue-router'

import { isNavigationRouteMetadata, type HeaderTranslationKey } from './header-config'
import type { NavigationItemData } from '@/types/navigation'

export function getNavigationItemsForRoute(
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
