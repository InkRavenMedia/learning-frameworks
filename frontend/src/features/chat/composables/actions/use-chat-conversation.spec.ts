import { ref } from 'vue'
import { describe, expect, it } from 'vitest'

import { createDemoConversations } from '@/features/chat/demo-data/conversations'
import type { ChatMessageData } from '@/types/chat'

import { useChatConversations } from './use-chat-conversation'

describe('useChatConversations', () => {
  const [firstSample, secondSample] = createDemoConversations()

  if (!firstSample || !secondSample) {
    throw new Error('Conversation state tests require two sample conversations')
  }

  const message: ChatMessageData = {
    id: 'test-message',
    role: 'user',
    content: 'A new message',
    mode: 'plain',
    status: 'complete',
    sources: [],
  }

  it('starts with a fresh empty chat while keeping sample histories available for selection', () => {
    const state = useChatConversations(ref('New exploration'))

    expect(state.activeConversationId.value).toBeTruthy()
    expect(state.activeConversationId.value).not.toBe(firstSample.id)
    expect(state.activeConversationId.value).not.toBe(secondSample.id)
    expect(state.messages.value).toEqual([])
    expect(state.sidebarConversations.value).toEqual([
      { id: state.activeConversationId.value, title: 'New exploration' },
      { id: firstSample.id, title: firstSample.title },
      { id: secondSample.id, title: secondSample.title },
    ])
  })

  it('stores startup messages separately and preserves them when returning from sample histories', () => {
    const state = useChatConversations(ref('New exploration'))
    const startupId = state.activeConversationId.value

    expect(state.appendMessage(startupId, message)).toBe(true)
    expect(state.messages.value).toEqual([message])

    state.selectConversation(firstSample.id)

    expect(state.messages.value).toEqual(firstSample.messages)

    state.selectConversation(secondSample.id)

    expect(state.messages.value).toEqual(secondSample.messages)

    state.selectConversation(startupId)

    expect(state.messages.value).toEqual([message])
  })

  it('switches between histories without changing either stored history', () => {
    const state = useChatConversations(ref('New exploration'))

    expect(state.selectConversation(secondSample.id)).toBe(true)
    expect(state.activeConversationId.value).toBe(secondSample.id)
    expect(state.messages.value).toEqual(secondSample.messages)

    expect(state.selectConversation(firstSample.id)).toBe(true)
    expect(state.messages.value).toEqual(firstSample.messages)

    state.selectConversation(secondSample.id)

    expect(state.messages.value).toEqual(secondSample.messages)
  })

  it('appends to the requested history even when another conversation is selected', () => {
    const state = useChatConversations(ref('New exploration'))
    state.selectConversation(secondSample.id)

    expect(state.appendMessage(firstSample.id, message)).toBe(true)
    expect(state.activeConversationId.value).toBe(secondSample.id)
    expect(state.messages.value).toEqual(secondSample.messages)

    state.selectConversation(firstSample.id)

    expect(state.messages.value).toEqual([...firstSample.messages, message])
  })

  it('rejects unknown IDs without changing selection or either history', () => {
    const state = useChatConversations(ref('New exploration'))
    const startupId = state.activeConversationId.value

    expect(state.selectConversation('missing-conversation')).toBe(false)
    expect(state.appendMessage('missing-conversation', message)).toBe(false)
    expect(state.activeConversationId.value).toBe(startupId)
    expect(state.messages.value).toEqual([])
    expect(state.sidebarConversations.value).toHaveLength(3)

    state.selectConversation(firstSample.id)

    expect(state.messages.value).toEqual(firstSample.messages)

    state.selectConversation(secondSample.id)

    expect(state.messages.value).toEqual(secondSample.messages)
  })

  it('reacts to default title changes without overwriting custom titles or messages', () => {
    const defaultTitle = ref('New exploration')
    const state = useChatConversations(defaultTitle)
    const startupId = state.activeConversationId.value

    defaultTitle.value = 'Neue Erkundung'

    expect(state.sidebarConversations.value).toEqual([
      { id: startupId, title: 'Neue Erkundung' },
      { id: firstSample.id, title: firstSample.title },
      { id: secondSample.id, title: secondSample.title },
    ])
    expect(state.activeConversationId.value).toBe(startupId)
    expect(state.messages.value).toEqual([])

    state.selectConversation(firstSample.id)

    expect(state.messages.value).toEqual(firstSample.messages)
  })

  it('creates independent conversation state for each composable instance', () => {
    const firstState = useChatConversations(ref('New exploration'))
    const secondState = useChatConversations(ref('New exploration'))

    expect(firstState.activeConversationId.value).not.toBe(secondState.activeConversationId.value)
    expect(firstState.messages.value).not.toBe(secondState.messages.value)
    firstState.selectConversation(firstSample.id)
    secondState.selectConversation(firstSample.id)

    expect(firstState.messages.value[0]).not.toBe(secondState.messages.value[0])

    firstState.appendMessage(firstSample.id, message)
    firstState.selectConversation(secondSample.id)

    expect(secondState.activeConversationId.value).toBe(firstSample.id)
    expect(secondState.messages.value).toEqual(firstSample.messages)

    firstState.selectConversation(firstSample.id)

    expect(firstState.messages.value).toEqual([...firstSample.messages, message])
  })
})
