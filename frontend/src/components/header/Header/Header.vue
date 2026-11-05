<script setup lang="ts">
import HeaderNavigation from '@/components/header/HeaderNavigation/HeaderNavigation.vue'
import HeaderLogo from '@/components/header/HeaderLogo/HeaderLogo.vue'
import HeaderLocalIndicator from '@/components/header/HeaderLocalIndicator/HeaderLocalIndicator.vue'
import HeaderWorkspaceTrigger from '@/components/header/HeaderWorkspaceTrigger/HeaderWorkspaceTrigger.vue'
import HeaderLanguageSelector from '@/components/header/HeaderLanguageSelector/HeaderLanguageSelector.vue'
import HeaderThemeToggle from '@/components/header/HeaderThemeToggle/HeaderThemeToggle.vue'
import HeaderMobileMenuTrigger from '@/components/header/HeaderMobileMenuTrigger/HeaderMobileMenuTrigger.vue'
import { MODAL_NAME, useModalStore } from '@/stores/modals'
import { HEADER_EVENTS, MOBILE_MENU_ID } from '@/features/header/header-config'

const modals = useModalStore()
</script>

<template>
  <header class="header">
    <HeaderLogo />
    <div class="header__desktop">
      <HeaderNavigation />
      <div class="header__tools">
        <HeaderLocalIndicator />
        <HeaderWorkspaceTrigger
          @[HEADER_EVENTS.openWorkspaceSettings]="modals.open(MODAL_NAME.workspace)"
        />
        <HeaderLanguageSelector />
        <HeaderThemeToggle />
      </div>
    </div>
    <div class="header__mobile-trigger">
      <HeaderMobileMenuTrigger
        :expanded="modals.isMobileMenuOpen"
        :controls="MOBILE_MENU_ID"
        @[HEADER_EVENTS.openMobileMenu]="modals.open(MODAL_NAME.mobileMenu)"
      />
    </div>
  </header>
</template>

<style scoped lang="scss" src="./Header.scss"></style>
