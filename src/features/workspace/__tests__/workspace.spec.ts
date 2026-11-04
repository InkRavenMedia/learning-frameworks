import { TextEncoder } from 'node:util'
import { createPinia, setActivePinia } from 'pinia'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { useWorkspaceStore } from '@/stores/workspace'
import { createWorkspaceEngine } from '../prototype-services'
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

  it('keeps export working when browser storage is unavailable', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Storage full')
    })
    engine.store.flush()
    expect(engine.store.status().status).toBe('session')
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
})
