<script setup lang="ts">
import { X } from '@lucide/vue'
import { toRef } from 'vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import HeaderLogo from '@/components/header/HeaderLogo/HeaderLogo.vue'
import HeaderNavigation from '@/components/header/HeaderNavigation/HeaderNavigation.vue'
import HeaderSettings from '@/components/header/HeaderSettings/HeaderSettings.vue'
import {
  HEADER_EVENTS,
  MOBILE_MENU_ID,
  NAVIGATION_ORIENTATION,
} from '@/features/header/header-config'
import { useHeaderTranslations } from '@/features/header/use-header-translations'
import { useMobileMenu } from '@/features/header/use-mobile-menu'
import { MODAL_EVENTS } from '@/stores/modals'

import styles from './MobileMenuModal.module.scss'

const props = defineProps<{ open: boolean }>()
const emit = defineEmits([MODAL_EVENTS.close])
const translations = useHeaderTranslations()
const { dialog, closeMenu, onDialogClose, openWorkspace } = useMobileMenu(
  toRef(props, 'open'),
  () => emit(MODAL_EVENTS.close),
)
</script>

<template>
  <Teleport to="body">
    <dialog
      :id="MOBILE_MENU_ID"
      ref="dialog"
      :class="styles.mobile_menu_modal"
      :aria-label="translations.mobileMenu"
      @cancel.prevent="closeMenu"
      @close="onDialogClose"
    >
      <div :class="styles.mobile_menu_modal__heading">
        <HeaderLogo :label="translations.home" @click="closeMenu" />
        <BaseButton
          :class="styles.mobile_menu_modal__close"
          :aria-label="translations.closeMenu"
          autofocus
          :action="closeMenu"
        >
          <X aria-hidden="true" />
        </BaseButton>
      </div>

      <div :class="styles.mobile_menu_modal__body">
        <HeaderNavigation
          :orientation="NAVIGATION_ORIENTATION.vertical"
          @[HEADER_EVENTS.navigate]="closeMenu"
        />

        <HeaderSettings
          :class="styles.mobile_menu_modal__settings"
          stacked
          @[HEADER_EVENTS.openWorkspaceSettings]="openWorkspace"
        />
      </div>
    </dialog>
  </Teleport>
</template>
