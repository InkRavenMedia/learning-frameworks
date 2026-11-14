<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'

import McpServerControls from '@/components/mcp/McpServerControls/McpServerControls.vue'
import McpToolInspector from '@/components/mcp/McpToolInspector/McpToolInspector.vue'
import McpToolList from '@/components/mcp/McpToolList/McpToolList.vue'
import { useMcpToolTester } from '@/features/mcp/use-mcp-tool-tester'
import { useMcpTranslations } from '@/features/mcp/use-mcp-translations'
import { useWorkspaceStore } from '@/stores/workspace'

const workspace = useWorkspaceStore()
const translations = useMcpTranslations()
const {
  argumentsText,
  connected,
  enabled,
  enabledTools,
  outcome,
  resetExample,
  runTest,
  selectedName,
  tool,
} = useMcpToolTester(workspace)
</script>

<template>
  <section class="mcp-tools-view">
    <header class="mcp-tools-view__heading">
      <div>
        <p class="mcp-tools-view__eyebrow">{{ translations.eyebrow }}</p>
        <h1>{{ translations.heading }}</h1>
        <p class="mcp-tools-view__intro">{{ translations.intro }}</p>
      </div>

      <RouterLink class="mcp-tools-view__chat-link" :to="{ name: 'chat' }">
        {{ translations.openChat }}
        <ArrowUpRight aria-hidden="true" />
      </RouterLink>
    </header>

    <McpServerControls
      class="mcp-tools-view__server"
      :connected="connected"
      :busy="workspace.toolTestBusy"
      @connect="workspace.setServerConnected"
    />

    <div class="mcp-tools-view__workbench">
      <McpToolList
        v-model="selectedName"
        :tools="workspace.tools"
        :enabled-tools="enabledTools"
        :busy="workspace.toolTestBusy"
      />

      <McpToolInspector
        v-if="tool"
        v-model:arguments-text="argumentsText"
        v-model:enabled="enabled"
        :tool="tool"
        :connected="connected"
        :busy="workspace.toolTestBusy"
        :outcome="outcome"
        @reset="resetExample"
        @run="runTest"
        @stop="workspace.stopToolTest"
      />
    </div>
  </section>
</template>

<style scoped lang="scss" src="./McpToolsView.scss"></style>
