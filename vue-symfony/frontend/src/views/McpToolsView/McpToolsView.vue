<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'

import PageHeader from '@/components/layout/PageHeader/PageHeader.vue'
import McpServerControls from '@/components/mcp/McpServerControls/McpServerControls.vue'
import McpToolInspector from '@/components/mcp/McpToolInspector/McpToolInspector.vue'
import McpToolList from '@/components/mcp/McpToolList/McpToolList.vue'
import { useMcpToolTester } from '@/features/mcp/use-mcp-tool-tester'
import { useMcpTranslations } from '@/features/mcp/use-mcp-translations'
import { ROUTE_NAME } from '@/router/route-names'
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
    <PageHeader
      class="mcp-tools-view__heading"
      :title="translations.heading"
      :description="translations.intro"
    >
      <template #trailing>
        <RouterLink class="mcp-tools-view__chat-link" :to="{ name: ROUTE_NAME.chat }">
          {{ translations.openChat }}
          <ArrowUpRight aria-hidden="true" />
        </RouterLink>
      </template>
    </PageHeader>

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
