import { defineStore } from 'pinia'
import { computed, onScopeDispose, ref, shallowRef, triggerRef } from 'vue'
import type { InjectionKey } from 'vue'

import { createWorkspaceEngine } from '@/features/workspace/prototype-services'
import {
  MAX_CONVERSATIONS,
  MAX_CONVERSATION_TITLE_LENGTH,
  MAX_TOOL_ARGUMENT_TEXT_LENGTH,
} from '@/features/workspace/workspace-config'
import type {
  FailureTarget,
  WorkspaceChunkSettings,
  WorkspaceSearchRequest,
  WorkspaceState,
  WorkspaceToolName,
  WorkspaceToolTestOutcome,
} from '@/features/workspace/workspace-types'
import type { ChatMode } from '@/types/chat'

function findActiveConversation(workspace: WorkspaceState) {
  return workspace.conversations.find(({ id }) => id === workspace.settings.activeConversationId)
}

function getErrorCode(error: unknown) {
  if (error instanceof Error && 'code' in error && typeof error.code === 'string') return error.code
  return 'UNKNOWN'
}

export const useWorkspaceStore = defineStore('workspace', () => {
  const engine = createWorkspaceEngine()
  const state = shallowRef(engine.store.get())
  const storage = ref(engine.store.status())
  const busyConversationIds = ref<string[]>([])
  const knowledgeOperation = Symbol('knowledge')
  const knowledgeBusy = ref(false)
  const toolTestOperation = Symbol('tool-test')
  const toolTestBusy = ref(false)
  const tools = engine.services.mcp.tools
  let pendingReplacements = 0
  const operations = new Map<
    string | symbol,
    { controller: AbortController; promise: Promise<unknown> }
  >()

  const unsubscribe = engine.store.subscribe((value) => {
    state.value = value
    triggerRef(state)
  })
  const refreshStorage = () => {
    storage.value = engine.store.status()
  }
  document.addEventListener('ai:storage', refreshStorage)

  const activeConversation = computed(() => {
    const conversation = findActiveConversation(state.value)
    // The engine mutates conversations in place, so give Vue a new value on each update.
    return conversation && { ...conversation }
  })

  function setSimulation(key: 'slow' | 'noResults', value: boolean) {
    engine.store.update((workspace) => {
      workspace.settings.simulation[key] = value
    })
  }

  function setFailure(value: FailureTarget) {
    engine.store.update((workspace) => {
      workspace.settings.simulation.failNext = value
    })
  }

  function selectConversation(id: string) {
    if (!state.value.conversations.some((conversation) => conversation.id === id)) return false
    engine.store.update((workspace) => {
      workspace.settings.activeConversationId = id
    })
    return true
  }

  function setDraft(value: string) {
    engine.store.update((workspace) => {
      const conversation = findActiveConversation(workspace)
      if (conversation) conversation.draft = value
    })
  }

  function setMode(value: ChatMode) {
    engine.store.update((workspace) => {
      const conversation = findActiveConversation(workspace)
      if (conversation) conversation.mode = value
    })
  }

  function newConversation() {
    if (state.value.conversations.length >= MAX_CONVERSATIONS) return false
    const conversation = engine.store.createConversation()
    engine.store.update((workspace) => {
      workspace.conversations.push(conversation)
      workspace.settings.activeConversationId = conversation.id
    })
    return true
  }

  function renameConversation(id: string, title: string) {
    const name = title.trim()
    const conversation = state.value.conversations.find((item) => item.id === id)
    if (!conversation || !name || name.length > MAX_CONVERSATION_TITLE_LENGTH) return false
    engine.store.update(() => {
      conversation.title = name
      conversation.titleEdited = true
      conversation.updatedAt = new Date().toISOString()
    })
    return true
  }

  function deleteConversation(id: string) {
    const index = state.value.conversations.findIndex((item) => item.id === id)
    if (index === -1) return
    operations.get(id)?.controller.abort()
    engine.store.update((workspace) => {
      workspace.conversations.splice(index, 1)
      if (!workspace.conversations.length) {
        workspace.conversations.push(engine.store.createConversation())
      }
      if (workspace.settings.activeConversationId === id) {
        const next = workspace.conversations[index] ?? workspace.conversations[index - 1]!
        workspace.settings.activeConversationId = next.id
      }
    })
  }

  async function sendMessage(conversationId: string, text: string, mode: ChatMode) {
    const rejection = engine.services.chat.getSendRejection(conversationId, text)
    if (rejection) return rejection
    engine.store.update((workspace) => {
      const conversation = workspace.conversations.find((item) => item.id === conversationId)
      if (conversation) conversation.mode = mode
    })
    const controller = new AbortController()
    busyConversationIds.value.push(conversationId)
    const promise = engine.services.chat
      .sendMessage({
        conversationId,
        text,
        signal: controller.signal,
        requestApproval: async (request) =>
          window.confirm(`Allow ${request.name}?\n\n${JSON.stringify(request.arguments, null, 2)}`),
      })
      .then(() => undefined)
      .catch(() => {
        // The service records errors on the response and its activity run.
      })
      .finally(() => {
        operations.delete(conversationId)
        busyConversationIds.value = busyConversationIds.value.filter((id) => id !== conversationId)
      })
    operations.set(conversationId, { controller, promise })
    await promise
  }

  async function stopOperations() {
    const pending = [...operations.values()]
    pending.forEach(({ controller }) => controller.abort())
    await Promise.allSettled(pending.map(({ promise }) => promise))
  }

  function runKnowledgeOperation<T>(action: (signal: AbortSignal) => Promise<T | string>) {
    if (knowledgeBusy.value || pendingReplacements) return Promise.resolve('BUSY')

    const controller = new AbortController()
    const { signal } = controller
    knowledgeBusy.value = true
    const promise = Promise.resolve()
      .then(() => (signal.aborted ? 'CANCELLED' : action(signal)))
      .catch(getErrorCode)
      .finally(() => {
        operations.delete(knowledgeOperation)
        knowledgeBusy.value = false
      })
    operations.set(knowledgeOperation, { controller, promise })
    return promise
  }

  function indexDocument(documentId: string, settings: WorkspaceChunkSettings) {
    return runKnowledgeOperation(async (signal) => {
      await engine.services.knowledge.processDocument({ documentId, settings, signal })
    })
  }

  function importKnowledgeDocument(
    input: File | { name: string; text: string },
    replaceId?: string,
  ) {
    return runKnowledgeOperation(async (signal) => {
      let text: string
      if (input instanceof File) {
        if (input.size > engine.services.knowledge.MAX_FILE_BYTES) return 'FILE_TOO_LARGE'
        try {
          text = await input.text()
        } catch {
          return 'READ_FAILED'
        }
      } else {
        text = input.text
      }
      if (signal.aborted) return 'CANCELLED'

      return engine.services.knowledge.importDocument({ name: input.name, text, replaceId })
    })
  }

  function deleteDocument(documentId: string) {
    return runKnowledgeOperation(() => engine.services.knowledge.deleteDocument(documentId))
  }

  function searchDocuments(request: WorkspaceSearchRequest) {
    return runKnowledgeOperation((signal) =>
      engine.services.knowledge.searchKnowledge({ ...request, signal }),
    )
  }

  function stopKnowledgeOperation() {
    operations.get(knowledgeOperation)?.controller.abort()
  }

  function prepareDocumentQuestion(query: string, documentIds: string[] | null) {
    const conversation = activeConversation.value
    const preserveChat =
      conversation &&
      (conversation.draft.trim() || busyConversationIds.value.includes(conversation.id))
    if (preserveChat && !newConversation()) return false

    engine.store.update((workspace) => {
      const conversation = findActiveConversation(workspace)
      if (!conversation) return
      conversation.mode = 'documents'
      conversation.draft = query
      conversation.documentIds = documentIds?.slice() ?? null
    })
    return true
  }

  function setServerConnected(connected: boolean) {
    engine.store.update((workspace) => {
      workspace.settings.serverConnected = connected
    })
  }

  function setToolEnabled(name: WorkspaceToolName, enabled: boolean) {
    engine.store.update((workspace) => {
      workspace.settings.toolEnabled[name] = enabled
    })
  }

  async function testTool(
    name: WorkspaceToolName,
    argumentsText: string,
  ): Promise<WorkspaceToolTestOutcome> {
    if (toolTestBusy.value || pendingReplacements) return { error: 'BUSY' }
    if (argumentsText.length > MAX_TOOL_ARGUMENT_TEXT_LENGTH) return { error: 'ARGUMENTS_TOO_LONG' }

    let args: unknown
    try {
      args = JSON.parse(argumentsText)
    } catch {
      return { error: 'INVALID_JSON' }
    }

    const controller = new AbortController()
    toolTestBusy.value = true
    const promise = engine.services.mcp
      .callTool({ name, arguments: args, signal: controller.signal })
      .catch((error: unknown) => ({ error: getErrorCode(error) }))
      .finally(() => {
        operations.delete(toolTestOperation)
        toolTestBusy.value = false
      })
    operations.set(toolTestOperation, { controller, promise })
    return promise
  }

  function stopToolTest() {
    operations.get(toolTestOperation)?.controller.abort()
  }

  function exportWorkspace() {
    engine.store.flush()
    return engine.store.export()
  }

  function downloadJson(filename: string, data: unknown) {
    try {
      engine.utils.download(filename, JSON.stringify(data, null, 2), 'application/json')
      return true
    } catch {
      return false
    }
  }

  function exportRun(id: string) {
    const run = state.value.runs.find((item) => item.id === id)
    return !!run && downloadJson(`ai-lab-${id}.json`, run)
  }

  function exportActivity() {
    return downloadJson('ai-lab-activity.json', {
      exportedAt: new Date().toISOString(),
      runs: state.value.runs,
    })
  }

  async function readBackup(file: File) {
    if (file.size > 30 * 1048576)
      throw new Error('A workspace backup must be no larger than 30 MiB.')
    let input: unknown
    try {
      input = JSON.parse(await file.text())
    } catch {
      throw new Error('This file is not valid JSON. Your current workspace has not been changed.')
    }
    return engine.store.validateState(input)
  }

  async function replaceWorkspace(replace: () => void) {
    pendingReplacements++
    try {
      await stopOperations()
      replace()
      refreshStorage()
    } finally {
      pendingReplacements--
    }
  }

  async function restoreWorkspace(input: WorkspaceState) {
    const validated = engine.store.validateState(input)
    await replaceWorkspace(() => engine.store.import(validated))
  }

  function resetWorkspace() {
    return replaceWorkspace(engine.store.reset)
  }

  onScopeDispose(() => {
    operations.forEach(({ controller }) => controller.abort())
    unsubscribe()
    engine.store.dispose()
    document.removeEventListener('ai:storage', refreshStorage)
  })

  return {
    state,
    storage,
    activeConversation,
    busyConversationIds,
    knowledgeBusy,
    tools,
    toolTestBusy,
    setSimulation,
    setFailure,
    selectConversation,
    setDraft,
    setMode,
    newConversation,
    renameConversation,
    deleteConversation,
    sendMessage,
    importKnowledgeDocument,
    indexDocument,
    deleteDocument,
    searchDocuments,
    stopKnowledgeOperation,
    prepareDocumentQuestion,
    previewChunks: engine.services.knowledge.previewChunks,
    setServerConnected,
    setToolEnabled,
    testTool,
    stopToolTest,
    exportWorkspace,
    exportRun,
    exportActivity,
    readBackup,
    restoreWorkspace,
    resetWorkspace,
  }
})

export type WorkspaceStore = ReturnType<typeof useWorkspaceStore>
export const workspaceKey: InjectionKey<WorkspaceStore> = Symbol('workspace')
