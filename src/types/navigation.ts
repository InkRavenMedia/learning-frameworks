import type { RouteRecordName } from 'vue-router'

export interface NavigationItemData {
  name: RouteRecordName
  label: string
  order: number
}
