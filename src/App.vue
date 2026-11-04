<script setup lang="ts">
import { provide } from 'vue'
import { RouterView } from 'vue-router'
import HeaderWorkspaceTrigger from '@/components/header/HeaderWorkspaceTrigger/HeaderWorkspaceTrigger.vue'
import { useModalStore } from '@/stores/modals'
import ModalHost from '@/components/modals/ModalHost/ModalHost.vue'
import { useWorkspaceStore, workspaceKey } from '@/stores/workspace'

const modals = useModalStore()

provide(workspaceKey, useWorkspaceStore())
</script>

<template>
  <div class="app">
    <HeaderWorkspaceTrigger @open="modals.open('workspace')" />

    <main class="app-content">
      <RouterView />
    </main>

    <ModalHost />
  </div>
</template>
