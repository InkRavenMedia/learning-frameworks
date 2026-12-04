<script setup lang="ts">
import { computed, useId } from 'vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import { ButtonVariant } from '@/components/generic/BaseButton/button-config'
import { useMcpTranslations } from '@/features/mcp/use-mcp-translations'
import { MAX_TOOL_ARGUMENT_TEXT_LENGTH } from '@/features/workspace/workspace-config'
import type { WorkspaceTool, WorkspaceToolTestOutcome } from '@/features/workspace/workspace-types'

const props = defineProps<{
  tool: WorkspaceTool
  connected: boolean
  busy: boolean
  outcome?: WorkspaceToolTestOutcome
}>()

const argumentsText = defineModel<string>('argumentsText', { required: true })
const enabled = defineModel<boolean>('enabled', { required: true })
const emit = defineEmits<{ run: []; stop: []; reset: [] }>()

const headingId = useId()
const inputId = useId()
const noteId = useId()
const translations = useMcpTranslations()
const schema = computed(() => JSON.stringify(props.tool.schema, null, 2))
const error = computed(() => (props.outcome && 'error' in props.outcome ? props.outcome.error : ''))
const result = computed(() =>
  props.outcome && 'result' in props.outcome ? JSON.stringify(props.outcome.result, null, 2) : '',
)
const feedback = computed(() => {
  if (props.busy) return translations.value.running
  if (error.value === 'CANCELLED') return translations.value.cancelled
  return result.value ? translations.value.complete : ''
})

function stopIfBusy(event: MouseEvent) {
  if (!props.busy) return
  event.preventDefault()
  emit('stop')
}
</script>

<template>
  <section class="mcp-tool-inspector" :aria-labelledby="headingId">
    <header class="mcp-tool-inspector__heading">
      <div>
        <h2 :id="headingId">{{ translations.tools[tool.name].title }}</h2>
        <code>{{ tool.name }}</code>
      </div>
      <label class="mcp-tool-inspector__toggle">
        <input v-model="enabled" type="checkbox" :disabled="busy" />
        {{ translations.enableTool }}
      </label>
    </header>

    <details class="mcp-tool-inspector__schema">
      <summary>{{ translations.inputSchema }}</summary>
      <pre :aria-label="translations.inputSchema" tabindex="0">{{ schema }}</pre>
    </details>

    <form class="mcp-tool-inspector__form" @submit.prevent="emit('run')">
      <label :for="inputId">{{ translations.arguments }}</label>
      <textarea
        :id="inputId"
        v-model="argumentsText"
        :maxlength="MAX_TOOL_ARGUMENT_TEXT_LENGTH"
        :disabled="busy"
        rows="6"
        spellcheck="false"
        required
      ></textarea>

      <div class="mcp-tool-inspector__actions">
        <BaseButton
          :variant="ButtonVariant.Secondary"
          :disabled="busy"
          :action="() => emit('reset')"
        >
          {{ translations.resetExample }}
        </BaseButton>
        <BaseButton
          :type="busy ? 'button' : 'submit'"
          :variant="busy ? ButtonVariant.Secondary : ButtonVariant.Primary"
          :disabled="!busy && (!connected || !enabled)"
          :aria-describedby="noteId"
          :action="stopIfBusy"
        >
          {{ busy ? translations.stop : translations.run }}
        </BaseButton>
      </div>
    </form>

    <p :id="noteId" class="mcp-tool-inspector__note">
      <template v-if="!connected">{{ translations.connectToRun }}</template>
      <template v-else-if="!enabled">{{ translations.enableToRun }}</template>
      <template v-else>{{ translations.approvalNote }}</template>
    </p>

    <p class="mcp-tool-inspector__feedback" role="status">{{ feedback }}</p>
    <p v-if="error && error !== 'CANCELLED'" class="mcp-tool-inspector__error" role="alert">
      {{ translations.error(error) }}
    </p>

    <div v-if="result" class="mcp-tool-inspector__result">
      <h3>{{ translations.result }}</h3>
      <pre :aria-label="translations.result" tabindex="0">{{ result }}</pre>
    </div>
  </section>
</template>

<style scoped lang="scss" src="./McpToolInspector.scss"></style>
