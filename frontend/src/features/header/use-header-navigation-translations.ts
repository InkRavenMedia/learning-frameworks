import { computed } from 'vue'
import { useRouter } from 'vue-router'

import { getNavigationItemsForRoute } from './get-navigation-items-for-route'
import { HEADER_TRANSLATION } from './header-config'
import { useTranslations } from '@/i18n/use-translations'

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
