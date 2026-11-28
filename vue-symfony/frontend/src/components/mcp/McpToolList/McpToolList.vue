<script setup lang="ts">
import { useId } from 'vue'

import { useMcpTranslations } from '@/features/mcp/use-mcp-translations'
import type { WorkspaceTool, WorkspaceToolName } from '@/features/workspace/workspace-types'

defineProps<{
  tools: readonly WorkspaceTool[]
  enabledTools: Readonly<Record<WorkspaceToolName, boolean>>
  busy: boolean
}>()

const selectedName = defineModel<WorkspaceToolName>({ required: true })
const groupName = useId()
const translations = useMcpTranslations()
</script>

<template>
  <fieldset class="mcp-tool-list" :disabled="busy">
    <legend>{{ translations.availableTools }}</legend>
    <label v-for="tool in tools" :key="tool.name" class="mcp-tool-list__item">
      <input v-model="selectedName" type="radio" :name="groupName" :value="tool.name" />
      <span class="mcp-tool-list__description">
        <strong>{{ translations.tools[tool.name].title }}</strong>
        <code>{{ tool.name }}</code>
        <span>{{ translations.tools[tool.name].description }}</span>
        <span class="mcp-tool-list__state" :data-enabled="enabledTools[tool.name]">
          {{ enabledTools[tool.name] ? translations.enabled : translations.disabled }}
        </span>
      </span>
    </label>
  </fieldset>
</template>

<style scoped lang="scss" src="./McpToolList.scss"></style>
