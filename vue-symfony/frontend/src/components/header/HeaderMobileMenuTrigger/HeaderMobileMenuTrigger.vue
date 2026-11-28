<script setup lang="ts">
import { Menu } from '@lucide/vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import { MOBILE_MENU_ID } from '@/features/header/header-config'
import { MODAL_NAME, useModalStore } from '@/stores/modals'

defineProps<{ label: string }>()

const modals = useModalStore()
</script>

<template>
  <BaseButton
    class="header-mobile-menu-trigger"
    :aria-label="label"
    :title="label"
    aria-haspopup="dialog"
    :aria-expanded="modals.isMobileMenuOpen"
    :aria-controls="MOBILE_MENU_ID"
    :action="() => modals.open(MODAL_NAME.mobileMenu)"
  >
    <Menu class="header-mobile-menu-trigger__icon" aria-hidden="true" />
  </BaseButton>
</template>

<style scoped lang="scss" src="./HeaderMobileMenuTrigger.scss"></style>
