<script setup lang="ts">
import { Menu } from '@lucide/vue'

import { HEADER_EVENTS, HEADER_TRANSLATION, MOBILE_MENU_ID } from '@/features/header/header-config'
import { useTranslations } from '@/i18n/use-translations'

withDefaults(
  defineProps<{
    expanded?: boolean
  }>(),
  { expanded: false },
)

defineEmits([HEADER_EVENTS.openMobileMenu])

const { translate } = useTranslations()
</script>

<template>
  <button
    type="button"
    class="header-mobile-menu-trigger"
    :aria-label="translate(HEADER_TRANSLATION.openMenu)"
    :title="translate(HEADER_TRANSLATION.openMenu)"
    aria-haspopup="dialog"
    :aria-expanded="expanded"
    :aria-controls="MOBILE_MENU_ID"
    @click="$emit(HEADER_EVENTS.openMobileMenu)"
  >
    <Menu class="header-mobile-menu-trigger__icon" aria-hidden="true" />
  </button>
</template>

<style scoped lang="scss" src="./HeaderMobileMenuTrigger.scss"></style>
