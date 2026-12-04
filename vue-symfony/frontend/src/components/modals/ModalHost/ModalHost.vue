<script setup lang="ts">
import WorkspaceModal from '@/components/modals/WorkspaceModal/WorkspaceModal.vue'
import { MODAL_EVENTS, MODAL_NAME, useModalStore } from '@/stores/modals'

const modals = useModalStore()
</script>

<template>
  <WorkspaceModal
    :open="modals.activeModal === MODAL_NAME.workspace"
    @[MODAL_EVENTS.close]="modals.close(MODAL_NAME.workspace)"
  />
</template>
