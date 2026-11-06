<script setup lang="ts">
import { Menu } from '@lucide/vue'

import { HEADER_TRANSLATION, MOBILE_MENU_ID } from '@/features/header/header-config'
import { useTranslations } from '@/i18n/use-translations'
import { MODAL_NAME, useModalStore } from '@/stores/modals'

const { translate } = useTranslations()
const modals = useModalStore()
</script>

<template>
  <button
    type="button"
    class="header-mobile-menu-trigger"
    :aria-label="translate(HEADER_TRANSLATION.openMenu)"
    :title="translate(HEADER_TRANSLATION.openMenu)"
    aria-haspopup="dialog"
    :aria-expanded="modals.isMobileMenuOpen"
    :aria-controls="MOBILE_MENU_ID"
    @click="modals.open(MODAL_NAME.mobileMenu)"
  >
    <Menu class="header-mobile-menu-trigger__icon" aria-hidden="true" />
  </button>
</template>

<style scoped lang="scss" src="./HeaderMobileMenuTrigger.scss"></style>
