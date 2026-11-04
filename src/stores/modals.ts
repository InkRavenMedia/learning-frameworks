import { defineStore } from 'pinia'
import { ref } from 'vue'

type ModalName = 'workspace' | 'mobileMenu'

export const useModalStore = defineStore('modals', () => {
  const activeModal = ref<ModalName | null>(null)

  function open(name: ModalName) {
    activeModal.value = name
  }

  function close(name: ModalName) {
    if (activeModal.value === name) activeModal.value = null
  }

  return { activeModal, open, close }
})
