import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const MODAL_NAME = {
  workspace: 'workspace',
  mobileMenu: 'mobileMenu',
} as const

export const MODAL_EVENTS = {
  close: 'close',
} as const

type ModalName = (typeof MODAL_NAME)[keyof typeof MODAL_NAME]

export const useModalStore = defineStore('modalVisibility', () => {
  const activeModal = ref<ModalName | null>(null)
  const isMobileMenuOpen = computed(() => activeModal.value === MODAL_NAME.mobileMenu)

  function open(name: ModalName) {
    activeModal.value = name
  }

  function close(name: ModalName) {
    if (activeModal.value === name) activeModal.value = null
  }

  return { activeModal, isMobileMenuOpen, open, close }
})
