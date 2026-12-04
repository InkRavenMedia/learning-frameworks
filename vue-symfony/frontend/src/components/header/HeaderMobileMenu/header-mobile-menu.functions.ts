import { nextTick, onBeforeUnmount, onMounted, ref, watch, watchEffect } from 'vue'
import { useRoute } from 'vue-router'

import { MOBILE_MENU_ID } from '@/features/header/header-config'
import { MODAL_NAME, useModalStore } from '@/stores/modals'

export function useMobileMenu() {
  const dialog = ref<HTMLDialogElement | null>(null)
  const route = useRoute()
  const modals = useModalStore()
  let previousOverflow: string | null = null

  function unlockScroll() {
    if (previousOverflow === null) return
    document.body.style.overflow = previousOverflow
    previousOverflow = null
  }

  function closeMenu() {
    modals.close(MODAL_NAME.mobileMenu)
  }

  function onDialogClose() {
    if (modals.isMobileMenuOpen && !dialog.value?.open) closeMenu()
  }

  async function openWorkspace() {
    closeMenu()
    await nextTick()
    modals.open(MODAL_NAME.workspace)
  }

  function onResize() {
    if (!modals.isMobileMenuOpen) return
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

      if (modals.isMobileMenuOpen && !element.open) {
        previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        element.showModal()
        element.scrollTop = 0
      } else if (!modals.isMobileMenuOpen) {
        if (element.open) element.close()
        unlockScroll()
      }
    },
    { flush: 'post' },
  )

  watch(
    () => route.fullPath,
    () => {
      if (modals.isMobileMenuOpen) closeMenu()
    },
  )

  onMounted(() => window.addEventListener('resize', onResize))
  onBeforeUnmount(() => {
    window.removeEventListener('resize', onResize)
    if (dialog.value?.open) dialog.value.close()
    unlockScroll()
  })

  return { dialog, closeMenu, onDialogClose, openWorkspace }
}
