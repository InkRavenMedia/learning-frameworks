<script setup lang="ts">
import { Menu } from '@lucide/vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import { MOBILE_MENU_ID } from '@/features/header/header-config'
import { useHeaderTranslations } from '@/features/header/use-header-translations'
import { MODAL_NAME, useModalStore } from '@/stores/modals'

import styles from './HeaderMobileMenuTrigger.module.scss'

const modals = useModalStore()
const translations = useHeaderTranslations()
</script>

<template>
  <BaseButton
    :class="styles.header_mobile_menu_trigger"
    :aria-label="translations.openMenu"
    :title="translations.openMenu"
    aria-haspopup="dialog"
    :aria-expanded="modals.isMobileMenuOpen"
    :aria-controls="MOBILE_MENU_ID"
    :action="() => modals.open(MODAL_NAME.mobileMenu)"
  >
    <Menu :class="styles.header_mobile_menu_trigger__icon" aria-hidden="true" />
  </BaseButton>
</template>
