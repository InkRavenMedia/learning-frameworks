import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch, watchEffect } from 'vue'
import { useRoute } from 'vue-router'

import { HEADER_TRANSLATION, MOBILE_MENU_ID } from '@/features/header/header-config'
import { useTranslations } from '@/i18n/use-translations'
import { MODAL_NAME, useModalStore } from '@/stores/modals'

export function useHeaderMobileMenuTranslations() {
  const { translate } = useTranslations()

  return computed(() => ({
    openMenu: translate(HEADER_TRANSLATION.openMenu),
    mobileMenu: translate(HEADER_TRANSLATION.mobileMenu),
    closeMenu: translate(HEADER_TRANSLATION.closeMenu),
  }))
}

export function useMobileMenu() {
  const panel = ref<HTMLElement | null>(null)
  const route = useRoute()
  const modals = useModalStore()
  const isOpen = computed(() => modals.isMobileMenuOpen)
  let previousOverflow: string | null = null

  function unlockScroll() {
    if (previousOverflow === null) return
    document.body.style.overflow = previousOverflow
    previousOverflow = null
  }

  function getTrigger() {
    return document.querySelector<HTMLButtonElement>(`[aria-controls="${MOBILE_MENU_ID}"]`)
  }

  function closeMenu() {
    if (!isOpen.value) return
    modals.close(MODAL_NAME.mobileMenu)
    getTrigger()?.focus({ preventScroll: true })
  }

  function toggleMenu() {
    if (isOpen.value) {
      closeMenu()
    } else {
      modals.open(MODAL_NAME.mobileMenu)
    }
  }

  async function openWorkspace() {
    closeMenu()
    await nextTick()
    modals.open(MODAL_NAME.workspace)
  }

  function onResize() {
    if (!isOpen.value) return
    const trigger = getTrigger()
    // Follow the header's CSS visibility so the breakpoint stays in one stylesheet.
    if (trigger?.getClientRects().length) return
    const logo = trigger?.closest('header')?.querySelector<HTMLAnchorElement>('a')
    modals.close(MODAL_NAME.mobileMenu)
    logo?.focus({ preventScroll: true })
  }

  function onKeydown(event: KeyboardEvent) {
    if (!isOpen.value || event.key !== 'Escape' || event.defaultPrevented) return
    event.preventDefault()
    closeMenu()
  }

  watchEffect(
    () => {
      if (isOpen.value && panel.value && previousOverflow === null) {
        previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        panel.value.scrollTop = 0
      } else if (!isOpen.value) {
        unlockScroll()
      }
    },
    { flush: 'post' },
  )

  watch(
    () => route.fullPath,
    closeMenu,
  )

  onMounted(() => {
    window.addEventListener('resize', onResize)
    window.addEventListener('keydown', onKeydown)
  })
  onBeforeUnmount(() => {
    window.removeEventListener('resize', onResize)
    window.removeEventListener('keydown', onKeydown)
    unlockScroll()
  })

  return { panel, isOpen, toggleMenu, closeMenu, openWorkspace }
}
