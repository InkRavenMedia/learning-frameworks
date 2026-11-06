import { computed, nextTick, ref } from 'vue'
import { useRouter } from 'vue-router'

import { WORKSPACE_TRANSLATION } from './workspace-config'
import { useTranslations } from '@/i18n/use-translations'
import { useWorkspaceStore } from '@/stores/workspace'
import type { FailureTarget, WorkspaceState } from './workspace-types'

export function useWorkspaceControls() {
  const workspace = useWorkspaceStore()
  const router = useRouter()
  const { translate } = useTranslations()
  const importInput = ref<HTMLInputElement | null>(null)
  const confirmationButton = ref<HTMLButtonElement | null>(null)
  const confirmation = ref<'restore' | 'reset' | null>(null)
  const pendingImport = ref<WorkspaceState | null>(null)
  const busy = ref(false)
  const error = ref('')
  const feedback = ref('')

  const slow = computed({
    get: () => workspace.state.settings.simulation.slow,
    set: (value: boolean) => workspace.setSimulation('slow', value),
  })
  const noResults = computed({
    get: () => workspace.state.settings.simulation.noResults,
    set: (value: boolean) => workspace.setSimulation('noResults', value),
  })
  const failNext = computed({
    get: () => workspace.state.settings.simulation.failNext,
    set: (value: FailureTarget) => workspace.setFailure(value),
  })

  function exportWorkspace() {
    error.value = ''
    try {
      const url = URL.createObjectURL(
        new Blob([workspace.exportWorkspace()], { type: 'application/json' }),
      )
      const link = document.createElement('a')
      link.href = url
      link.download = 'ai-lab-workspace.json'
      link.click()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
      feedback.value = translate(WORKSPACE_TRANSLATION.exported)
    } catch (cause) {
      error.value =
        cause instanceof Error ? cause.message : translate(WORKSPACE_TRANSLATION.operationFailed)
    }
  }

  async function prepareImport(event: Event) {
    const input = event.target
    if (!(input instanceof HTMLInputElement)) return
    const file = input.files?.[0]
    input.value = ''
    if (!file) return

    busy.value = true
    error.value = ''
    feedback.value = ''
    try {
      pendingImport.value = await workspace.readBackup(file)
      confirmation.value = 'restore'
      busy.value = false
      await nextTick()
      confirmationButton.value?.focus()
    } catch (cause) {
      error.value =
        cause instanceof Error ? cause.message : translate(WORKSPACE_TRANSLATION.operationFailed)
    } finally {
      busy.value = false
    }
  }

  async function requestReset() {
    error.value = ''
    feedback.value = ''
    confirmation.value = 'reset'
    await nextTick()
    confirmationButton.value?.focus()
  }

  function cancelReplacement() {
    confirmation.value = null
    pendingImport.value = null
  }

  async function confirmReplacement() {
    if (!confirmation.value || busy.value) return
    const action = confirmation.value
    busy.value = true
    error.value = ''
    try {
      if (action === 'restore' && pendingImport.value)
        await workspace.restoreWorkspace(pendingImport.value)
      else if (action === 'reset') await workspace.resetWorkspace()
      else return

      cancelReplacement()
      feedback.value = translate(
        action === 'restore' ? WORKSPACE_TRANSLATION.restored : WORKSPACE_TRANSLATION.resetDone,
      )
      await router.push({ name: 'chat' })
    } catch (cause) {
      error.value =
        cause instanceof Error ? cause.message : translate(WORKSPACE_TRANSLATION.operationFailed)
    } finally {
      busy.value = false
    }
  }

  return {
    workspace,
    importInput,
    confirmationButton,
    confirmation,
    busy,
    error,
    feedback,
    slow,
    noResults,
    failNext,
    exportWorkspace,
    prepareImport,
    requestReset,
    cancelReplacement,
    confirmReplacement,
  }
}
