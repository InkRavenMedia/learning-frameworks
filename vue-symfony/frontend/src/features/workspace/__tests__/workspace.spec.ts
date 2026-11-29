import { TextEncoder } from 'node:util'
import { createPinia, setActivePinia } from 'pinia'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { useWorkspaceStore } from '@/stores/workspace'
import { createWorkspaceEngine } from '../prototype-services'
import { MAX_CONVERSATIONS, WORKSPACE_STORAGE_STATUS } from '../workspace-config'
import type { WorkspaceEngine } from '../workspace-types'

describe('local workspace', () => {
  let engine: WorkspaceEngine

  beforeEach(() => {
    vi.useFakeTimers()
    vi.stubGlobal('TextEncoder', TextEncoder)
    localStorage.clear()
    engine = createWorkspaceEngine()
  })

  afterEach(() => {
    engine.store.dispose()
    vi.useRealTimers()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  it('round-trips conversations, documents, sources, settings, and activity in the original backup format', async () => {
    const id = engine.store.get().settings.activeConversationId
    const send = engine.services.chat.sendMessage({ conversationId: id, text: 'What is RAG?' })
    await vi.runAllTimersAsync()
    await send

    const backup = engine.store.export()
    expect(engine.store.get().documents).toHaveLength(3)
    expect(engine.store.get().conversations[0]?.messages[1]?.sources.length).toBeGreaterThan(0)
    expect(engine.store.get().runs.length).toBeGreaterThan(0)

    engine.store.reset()
    engine.store.import(JSON.parse(backup))
    expect(engine.store.export()).toBe(backup)
  })

  it('rejects broken references and activity-only files before replacing any state', () => {
    const before = engine.store.export()
    const invalid = JSON.parse(before)
    invalid.settings.activeConversationId = 'missing-conversation'

    expect(() => engine.store.import(invalid)).toThrow('This is not a valid AI Lab v1 workspace.')
    expect(() => engine.store.import({ runs: [] })).toThrow(
      'This is not a valid AI Lab v1 workspace.',
    )
    expect(engine.store.export()).toBe(before)
  })

  it('persists state so a new workspace instance restores it', () => {
    engine.store.update((state) => {
      state.conversations[0]!.draft = 'Keep my draft'
    })
    engine.store.flush()
    const expected = engine.store.export()
    const reloaded = createWorkspaceEngine()
    try {
      expect(reloaded.store.export()).toBe(expected)
    } finally {
      reloaded.store.dispose()
    }
  })

  it.each([MAX_CONVERSATIONS - 1, MAX_CONVERSATIONS + 1])(
    'preserves all saved conversations and prevents overflow with %i existing conversations',
    (count) => {
      engine.store.update((state) => {
        while (state.conversations.length < count) {
          state.conversations.push(engine.store.createConversation())
        }
      })
      engine.store.flush()
      const workspace = useWorkspaceStore(createPinia())
      try {
        expect(workspace.state.conversations).toHaveLength(count)
        expect(workspace.newConversation()).toBe(count < MAX_CONVERSATIONS)
        const before = workspace.exportWorkspace()
        expect(workspace.newConversation()).toBe(false)
        expect(workspace.exportWorkspace()).toBe(before)

        const reloaded = createWorkspaceEngine()
        try {
          expect(reloaded.store.export()).toBe(before)
        } finally {
          reloaded.store.dispose()
        }
      } finally {
        workspace.$dispose()
      }
    },
  )

  it('keeps an edited title and cancels only the deleted conversation’s response', async () => {
    const workspace = useWorkspaceStore(createPinia())
    try {
      const first = workspace.state.settings.activeConversationId
      expect(workspace.renameConversation(first, '  My title  ')).toBe(true)
      const retained = workspace.sendMessage(first, 'First question', 'plain')
      workspace.newConversation()
      const second = workspace.state.settings.activeConversationId
      const removed = workspace.sendMessage(second, 'Second question', 'plain')
      workspace.deleteConversation(second)

      expect(workspace.activeConversation?.id).toBe(first)
      expect(workspace.activeConversation?.title).toBe('My title')
      await vi.runAllTimersAsync()
      await Promise.all([retained, removed])

      expect(workspace.state.conversations.map(({ id }) => id)).toEqual([first])
      expect(workspace.activeConversation?.messages[1]?.status).toBe('complete')
      expect(workspace.busyConversationIds).toEqual([])
      expect(workspace.state.runs.map(({ status }) => status)).toEqual(['cancelled', 'success'])
      expect(() =>
        engine.store.validateState(JSON.parse(workspace.exportWorkspace())),
      ).not.toThrow()
    } finally {
      workspace.$dispose()
    }
  })

  it('keeps export working when browser storage is unavailable', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Storage full')
    })
    engine.store.flush()
    expect(engine.store.status().status).toBe(WORKSPACE_STORAGE_STATUS.Session)
    expect(engine.store.status().warning).toBeTruthy()
    expect(JSON.parse(engine.store.export()).documents).toHaveLength(3)
  })

  it('slows real service waits by the original factor', async () => {
    engine.store.update((state) => {
      state.settings.simulation.slow = true
    })
    let complete = false
    const waiting = engine.services.demo.wait(undefined, 100).then(() => {
      complete = true
    })
    await vi.advanceTimersByTimeAsync(499)
    expect(complete).toBe(false)
    await vi.advanceTimersByTimeAsync(1)
    await waiting
    expect(complete).toBe(true)
  })

  it('makes retrieval return no matches only while the switch is enabled', async () => {
    engine.store.update((state) => {
      state.settings.simulation.noResults = true
    })
    const empty = engine.services.knowledge.searchKnowledge({ query: 'retrieval' })
    await vi.runAllTimersAsync()
    expect((await empty).results).toEqual([])

    engine.store.update((state) => {
      state.settings.simulation.noResults = false
    })
    const matched = engine.services.knowledge.searchKnowledge({ query: 'retrieval' })
    await vi.runAllTimersAsync()
    expect((await matched).results.length).toBeGreaterThan(0)
  })

  it.each(['chat', 'tool', 'ingestion'] as const)(
    'fails the next %s operation once and consumes the setting',
    async (type) => {
      engine.store.update((state) => {
        state.settings.simulation.failNext = type
      })
      const document = engine.store.get().documents[0]!
      const operation =
        type === 'chat'
          ? engine.services.chat.sendMessage({
              conversationId: engine.store.get().settings.activeConversationId,
              text: 'Explain RAG',
            })
          : type === 'tool'
            ? engine.services.mcp.callTool({ name: 'list_documents', arguments: { status: 'all' } })
            : engine.services.knowledge.processDocument({
                documentId: document.id,
                settings: document.settings,
              })
      await Promise.all([
        expect(operation).rejects.toThrow(
          `A ${type} failure was triggered by Workspace demo controls.`,
        ),
        vi.runAllTimersAsync(),
      ])
      expect(engine.store.get().settings.simulation.failNext).toBe('')
      expect(() => engine.services.demo.maybeFail(type)).not.toThrow()
    },
  )

  it('aborts an active response before reset and prevents late writes into the replacement state', async () => {
    const pinia = createPinia()
    setActivePinia(pinia)
    const workspace = useWorkspaceStore()
    const oldId = workspace.state.settings.activeConversationId
    const sending = workspace.sendMessage(oldId, 'Explain RAG', 'documents')

    await workspace.resetWorkspace()
    const afterReset = workspace.exportWorkspace()
    await vi.runAllTimersAsync()
    await sending

    expect(workspace.state.settings.activeConversationId).not.toBe(oldId)
    expect(workspace.state.documents).toHaveLength(3)
    expect(workspace.state.conversations).toHaveLength(1)
    expect(workspace.state.runs).toEqual([])
    expect(workspace.exportWorkspace()).toBe(afterReset)
    workspace.$dispose()
  })

  it('cancels indexing before reset and blocks new imports during replacement', async () => {
    const workspace = useWorkspaceStore(createPinia())
    const file = new File(['Lumen calibration uses a blue reference prism.'], 'lumen.txt')
    try {
      const document = await workspace.importKnowledgeDocument(file)
      if (typeof document === 'string') throw new Error(document)
      const indexing = workspace.indexDocument(document.id, document.settings)
      await vi.advanceTimersByTimeAsync(0)
      expect(workspace.state.documents.find(({ name }) => name === file.name)?.status).toBe(
        'processing',
      )

      const resetting = workspace.resetWorkspace()
      expect(await workspace.importKnowledgeDocument(file)).toBe('BUSY')
      await resetting
      expect(await indexing).toBe('CANCELLED')

      await vi.runAllTimersAsync()
      expect(workspace.knowledgeBusy).toBe(false)
      expect(workspace.state.documents.some(({ name }) => name === file.name)).toBe(false)
      expect(workspace.state.runs).toEqual([])
    } finally {
      workspace.$dispose()
    }
  })
})
