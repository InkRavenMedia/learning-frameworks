import 'vue-router'

import type { NavigationRouteMetadata } from '@/features/header/header-config'

export {}

declare module 'vue-router' {
  interface RouteMeta {
    navigation?: NavigationRouteMetadata
  }
}
