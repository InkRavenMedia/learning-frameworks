<script setup lang="ts">
import WorkspaceModal from '@/components/modals/WorkspaceModal/WorkspaceModal.vue'
import { useModalStore } from '@/stores/modals'

const modals = useModalStore()
</script>

<template>
  <WorkspaceModal :open="modals.activeModal === 'workspace'" @close="modals.close('workspace')" />
</template>
