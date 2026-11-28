import { mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import { describe, expect, it } from 'vitest'

import de from '@/i18n/messages/de'
import en from '@/i18n/messages/en'
import type { ChatMessageData } from '@/types/chat'

import ChatMessages from './ChatMessages.vue'

function createTestI18n() {
  return createI18n({
    legacy: false,
    locale: 'en',
    fallbackLocale: 'en',
    messages: { en, de },
  })
}

describe('ChatMessages', () => {
  it('renders the supplied messages in a live log', () => {
    const messages: ChatMessageData[] = [
      {
        id: 'message-1',
        role: 'user',
        content: 'How does Vue reactivity work?',
        mode: 'plain',
        status: 'complete',
        sources: [],
      },
    ]
    const wrapper = mount(ChatMessages, {
      props: { messages },
      global: { plugins: [createTestI18n()] },
    })

    expect(wrapper.get('[role="log"]').attributes('aria-live')).toBe('polite')
    expect(wrapper.get('[role="log"]').attributes('aria-relevant')).toBe('additions text')
    expect(wrapper.findAll('.chat-message')).toHaveLength(1)
    expect(wrapper.get('.chat-message__content').text()).toBe('How does Vue reactivity work?')
  })

  it('forwards a selected source to its parent', async () => {
    const source = {
      id: 'source-1',
      name: 'Vue reactivity guide',
      order: 2,
      text: 'A saved excerpt',
      revision: 1,
    }
    const messages: ChatMessageData[] = [
      {
        id: 'message-1',
        role: 'assistant',
        content: 'Example response',
        mode: 'documents',
        status: 'complete',
        sources: [source],
      },
    ]
    const wrapper = mount(ChatMessages, {
      props: { messages },
      global: { plugins: [createTestI18n()] },
    })

    await wrapper.get('.chat-message__source').trigger('click')

    expect(wrapper.emitted('selectSource')).toEqual([[source]])
  })
})
