<script setup lang="ts">
import WorkspaceModal from '@/components/modals/WorkspaceModal/WorkspaceModal.vue'
import MobileMenuModal from '@/components/modals/MobileMenuModal/MobileMenuModal.vue'
import { MODAL_NAME, useModalStore } from '@/stores/modals'

const modals = useModalStore()
</script>

<template>
  <WorkspaceModal
    :open="modals.activeModal === MODAL_NAME.workspace"
    @close="modals.close(MODAL_NAME.workspace)"
  />
  <MobileMenuModal
    :open="modals.activeModal === MODAL_NAME.mobileMenu"
    @close="modals.close(MODAL_NAME.mobileMenu)"
  />
</template>
