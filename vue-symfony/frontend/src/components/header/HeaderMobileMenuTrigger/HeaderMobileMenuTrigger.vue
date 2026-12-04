<script setup lang="ts">
import { Menu, X } from '@lucide/vue'
import { computed } from 'vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import { useHeaderMobileMenuTranslations } from '@/components/header/HeaderMobileMenu/header-mobile-menu.functions'

import styles from './HeaderMobileMenuTrigger.module.scss'

const props = defineProps<{ menuId: string; isOpen: boolean }>()
const emit = defineEmits<{ toggle: [] }>()

const translations = useHeaderMobileMenuTranslations()
const label = computed(() =>
  props.isOpen ? translations.value.closeMenu : translations.value.openMenu,
)
</script>

<template>
  <BaseButton
    :class="styles.header_mobile_menu_trigger"
    :aria-label="label"
    :title="label"
    :aria-expanded="isOpen"
    :aria-controls="menuId"
    :action="() => emit('toggle')"
  >
    <X
      v-if="isOpen"
      :class="styles.header_mobile_menu_trigger__icon"
      aria-hidden="true"
    />
    <Menu v-else :class="styles.header_mobile_menu_trigger__icon" aria-hidden="true" />
  </BaseButton>
</template>
