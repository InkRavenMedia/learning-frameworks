import 'vue-router'

import type { NavigationRouteMetadata } from '@/features/header/header-config'
import type { PageSectionTranslationKey } from '@/features/layout/page-section-config'

export {}

declare module 'vue-router' {
  interface RouteMeta {
    navigation?: NavigationRouteMetadata
    sectionLabelKey?: PageSectionTranslationKey
  }
}
