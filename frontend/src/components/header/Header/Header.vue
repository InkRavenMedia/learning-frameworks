<script setup lang="ts">
import HeaderNavigation from '@/components/header/HeaderNavigation/HeaderNavigation.vue'
import HeaderLogo from '@/components/header/HeaderLogo/HeaderLogo.vue'
import HeaderSettings from '@/components/header/HeaderSettings/HeaderSettings.vue'
import HeaderMobileMenuTrigger from '@/components/header/HeaderMobileMenuTrigger/HeaderMobileMenuTrigger.vue'
import { MODAL_NAME, useModalStore } from '@/stores/modals'
import { HEADER_EVENTS } from '@/features/header/header-config'
import { useHeaderTranslations } from '@/features/header/use-header-translations'

const modals = useModalStore()
const translations = useHeaderTranslations()
</script>

<template>
  <header class="header">
    <HeaderLogo :label="translations.home" />
    <div class="header__desktop">
      <HeaderNavigation />
      <HeaderSettings
        class="header__tools"
        @[HEADER_EVENTS.openWorkspaceSettings]="modals.open(MODAL_NAME.workspace)"
      />
    </div>
    <div class="header__mobile-trigger">
      <HeaderMobileMenuTrigger :label="translations.openMenu" />
    </div>
  </header>
</template>

<style scoped lang="scss" src="./Header.scss"></style>
