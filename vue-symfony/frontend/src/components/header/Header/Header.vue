<script setup lang="ts">
import HeaderNavigation from '@/components/header/HeaderNavigation/HeaderNavigation.vue'
import HeaderLogo from '@/components/header/HeaderLogo/HeaderLogo.vue'
import HeaderSettings from '@/components/header/HeaderSettings/HeaderSettings.vue'
import HeaderMobileMenu from '@/components/header/HeaderMobileMenu/HeaderMobileMenu.vue'
import { MODAL_NAME, useModalStore } from '@/stores/modals'
import { HEADER_EVENTS } from '@/features/header/header-config'
import { useHeaderTranslations } from '@/features/header/use-header-translations'

import styles from './Header.module.scss'

const modals = useModalStore()
const translations = useHeaderTranslations()
</script>

<template>
  <header :class="styles.header">
    <HeaderLogo :label="translations.home" @click="modals.close(MODAL_NAME.mobileMenu)" />
    <div :class="styles.header__desktop">
      <HeaderNavigation />
      <HeaderSettings
        :class="styles.header__tools"
        @[HEADER_EVENTS.openWorkspaceSettings]="modals.open(MODAL_NAME.workspace)"
      />
    </div>
    <div :class="styles.header__mobile">
      <HeaderMobileMenu />
    </div>
  </header>
</template>
