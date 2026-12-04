<script setup lang="ts">
import HeaderMobileMenuTrigger from '@/components/header/HeaderMobileMenuTrigger/HeaderMobileMenuTrigger.vue'
import HeaderNavigation from '@/components/header/HeaderNavigation/HeaderNavigation.vue'
import HeaderSettings from '@/components/header/HeaderSettings/HeaderSettings.vue'
import {
  HEADER_EVENTS,
  MOBILE_MENU_ID,
  NAVIGATION_ORIENTATION,
} from '@/features/header/header-config'

import { useHeaderMobileMenuTranslations, useMobileMenu } from './header-mobile-menu.functions'
import styles from './HeaderMobileMenu.module.scss'

const translations = useHeaderMobileMenuTranslations()
const { panel, isOpen, toggleMenu, closeMenu, openWorkspace } = useMobileMenu()
</script>

<template>
  <HeaderMobileMenuTrigger :menu-id="MOBILE_MENU_ID" :is-open="isOpen" @toggle="toggleMenu" />

  <section
    :id="MOBILE_MENU_ID"
    ref="panel"
    :class="styles.header_mobile_menu"
    :aria-label="translations.mobileMenu"
    :hidden="!isOpen"
  >
    <div v-if="isOpen" :class="styles.header_mobile_menu__body">
      <HeaderNavigation
        :orientation="NAVIGATION_ORIENTATION.vertical"
        @[HEADER_EVENTS.navigate]="closeMenu"
      />

      <HeaderSettings
        :class="styles.header_mobile_menu__settings"
        stacked
        @[HEADER_EVENTS.openWorkspaceSettings]="openWorkspace"
      />
    </div>
  </section>
</template>
