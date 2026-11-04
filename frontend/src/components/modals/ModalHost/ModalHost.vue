<script setup lang="ts">
import WorkspaceModal from '@/components/modals/WorkspaceModal/WorkspaceModal.vue'
import MobileMenuModal from '@/components/modals/MobileMenuModal/MobileMenuModal.vue'
import { useModalStore } from '@/stores/modals'

const modals = useModalStore()
</script>

<template>
  <WorkspaceModal :open="modals.activeModal === 'workspace'" @close="modals.close('workspace')" />
  <MobileMenuModal
    :open="modals.activeModal === 'mobileMenu'"
    @close="modals.close('mobileMenu')"
  />
</template>
