import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch, watchEffect } from 'vue'
import type { Ref } from 'vue'
import { useRoute } from 'vue-router'

import { HEADER_TRANSLATION, MOBILE_MENU_ID } from './header-config'
import { useTranslations } from '@/i18n/use-translations'
import { MODAL_NAME, useModalStore } from '@/stores/modals'

export function useMobileMenu(isOpen: Readonly<Ref<boolean>>, onClose: () => void) {
  const dialog = ref<HTMLDialogElement | null>(null)
  const route = useRoute()
  const modals = useModalStore()
  const { translate } = useTranslations()
  let previousOverflow: string | null = null

  const translations = computed(() => ({
    title: translate(HEADER_TRANSLATION.mobileMenu),
    close: translate(HEADER_TRANSLATION.closeMenu),
    preferences: translate(HEADER_TRANSLATION.preferences),
    language: translate(HEADER_TRANSLATION.language),
    darkMode: translate(HEADER_TRANSLATION.darkMode),
    workspace: translate(HEADER_TRANSLATION.workspace),
  }))

  function unlockScroll() {
    if (previousOverflow === null) return
    document.body.style.overflow = previousOverflow
    previousOverflow = null
  }

  function closeMenu() {
    onClose()
  }

  function onDialogClose() {
    if (isOpen.value && !dialog.value?.open) closeMenu()
  }

  async function openWorkspace() {
    closeMenu()
    await nextTick()
    modals.open(MODAL_NAME.workspace)
  }

  function onResize() {
    if (!isOpen.value) return
    const trigger = document.querySelector<HTMLElement>(`[aria-controls="${MOBILE_MENU_ID}"]`)
    // Follow the header's CSS visibility so the breakpoint stays in one stylesheet.
    if (trigger?.getClientRects().length) return
    const logo = trigger?.closest('header')?.querySelector<HTMLAnchorElement>('a')
    closeMenu()
    void nextTick(() => logo?.focus())
  }

  watchEffect(
    () => {
      const element = dialog.value
      if (!element) return

      if (isOpen.value && !element.open) {
        previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        element.showModal()
        element.scrollTop = 0
      } else if (!isOpen.value) {
        if (element.open) element.close()
        unlockScroll()
      }
    },
    { flush: 'post' },
  )

  watch(
    () => route.fullPath,
    () => {
      if (isOpen.value) closeMenu()
    },
  )

  onMounted(() => window.addEventListener('resize', onResize))
  onBeforeUnmount(() => {
    window.removeEventListener('resize', onResize)
    if (dialog.value?.open) dialog.value.close()
    unlockScroll()
  })

  return { dialog, translations, closeMenu, onDialogClose, openWorkspace }
}
