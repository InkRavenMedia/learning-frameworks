<script setup lang="ts">
import { provide } from 'vue'
import { RouterView } from 'vue-router'
import { useWorkspaceStore, workspaceKey } from '@/stores/workspace'

provide(workspaceKey, useWorkspaceStore())
</script>

<template>
  <div class="app">
    <main class="app-content">
      <RouterView />
    </main>
  </div>
</template>
