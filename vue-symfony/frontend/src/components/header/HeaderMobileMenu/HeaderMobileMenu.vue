<script setup lang="ts">
import { X } from '@lucide/vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import HeaderLogo from '@/components/header/HeaderLogo/HeaderLogo.vue'
import HeaderMobileMenuTrigger from '@/components/header/HeaderMobileMenuTrigger/HeaderMobileMenuTrigger.vue'
import HeaderNavigation from '@/components/header/HeaderNavigation/HeaderNavigation.vue'
import HeaderSettings from '@/components/header/HeaderSettings/HeaderSettings.vue'
import {
  HEADER_EVENTS,
  MOBILE_MENU_ID,
  NAVIGATION_ORIENTATION,
} from '@/features/header/header-config'
import { useHeaderTranslations } from '@/features/header/use-header-translations'

import { useMobileMenu } from './header-mobile-menu.functions'
import styles from './HeaderMobileMenu.module.scss'

const translations = useHeaderTranslations()
const { dialog, closeMenu, onDialogClose, openWorkspace } = useMobileMenu()
</script>

<template>
  <HeaderMobileMenuTrigger />

  <Teleport to="body">
    <dialog
      :id="MOBILE_MENU_ID"
      ref="dialog"
      :class="styles.header_mobile_menu"
      :aria-label="translations.mobileMenu"
      @cancel.prevent="closeMenu"
      @close="onDialogClose"
    >
      <div :class="styles.header_mobile_menu__heading">
        <HeaderLogo :label="translations.home" @click="closeMenu" />
        <BaseButton
          :class="styles.header_mobile_menu__close"
          :aria-label="translations.closeMenu"
          autofocus
          :action="closeMenu"
        >
          <X aria-hidden="true" />
        </BaseButton>
      </div>

      <div :class="styles.header_mobile_menu__body">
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
    </dialog>
  </Teleport>
</template>
