<script setup lang="ts">
import { provide } from 'vue'
import { RouterView } from 'vue-router'
import Footer from '@/components/footer/Footer/Footer.vue'
import Header from '@/components/header/Header/Header.vue'
import ModalHost from '@/components/modals/ModalHost/ModalHost.vue'
import { useWorkspaceStore, workspaceKey } from '@/stores/workspace'

provide(workspaceKey, useWorkspaceStore())
</script>

<template>
  <div class="app">
    <Header />

    <main class="app-content">
      <RouterView />
    </main>

    <Footer />
    <ModalHost />
  </div>
</template>
