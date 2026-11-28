import { computed, onBeforeUnmount, reactive, ref, shallowRef } from 'vue'

import type {
  WorkspaceToolName,
  WorkspaceToolTestOutcome,
} from '@/features/workspace/workspace-types'
import type { WorkspaceStore } from '@/stores/workspace'

export function useMcpToolTester(workspace: WorkspaceStore) {
  const activeName = ref<WorkspaceToolName>(workspace.tools[0]?.name ?? 'search_documents')
  const argumentsByTool = reactive<Partial<Record<WorkspaceToolName, string>>>({})
  const outcome = shallowRef<WorkspaceToolTestOutcome>()
  const tool = computed(() => workspace.tools.find(({ name }) => name === activeName.value))
  const selectedName = computed({
    get: () => activeName.value,
    set(name: WorkspaceToolName) {
      activeName.value = name
      outcome.value = undefined
    },
  })
  const connected = computed(() => workspace.state.settings.serverConnected)
  const enabledTools = computed(() => ({ ...workspace.state.settings.toolEnabled }))
  const enabled = computed({
    get: () => enabledTools.value[activeName.value],
    set: (value: boolean) => workspace.setToolEnabled(activeName.value, value),
  })
  const argumentsText = computed({
    get: () => {
      const example = tool.value?.example ?? {}
      const document = workspace.state.documents[0]
      const input =
        activeName.value === 'get_document' && document
          ? { ...example, documentId: document.id }
          : example
      return argumentsByTool[activeName.value] ?? JSON.stringify(input, null, 2)
    },
    set: (text: string) => {
      argumentsByTool[activeName.value] = text
    },
  })

  function resetExample() {
    delete argumentsByTool[activeName.value]
    outcome.value = undefined
  }

  async function runTest() {
    if (workspace.toolTestBusy || !connected.value || !enabled.value) return
    outcome.value = undefined
    outcome.value = await workspace.testTool(activeName.value, argumentsText.value)
  }

  onBeforeUnmount(workspace.stopToolTest)

  return {
    argumentsText,
    connected,
    enabled,
    enabledTools,
    outcome,
    resetExample,
    runTest,
    selectedName,
    tool,
  }
}
