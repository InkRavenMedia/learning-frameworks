import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { createI18n } from 'vue-i18n'
import { afterEach, describe, expect, it, vi } from 'vitest'

import de from '@/i18n/messages/de'
import en from '@/i18n/messages/en'
import type { ChatMessageData } from '@/types/chat'

import ChatMessages from './ChatMessages.vue'

const originalScrollIntoView = Object.getOwnPropertyDescriptor(
  HTMLElement.prototype,
  'scrollIntoView',
)

afterEach(() => {
  if (originalScrollIntoView) {
    Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', originalScrollIntoView)
  } else {
    Reflect.deleteProperty(HTMLElement.prototype, 'scrollIntoView')
  }
})

function createTestI18n() {
  return createI18n({
    legacy: false,
    locale: 'en',
    fallbackLocale: 'en',
    messages: { en, de },
  })
}

describe('ChatMessages', () => {
  it('localizes its welcome state and reacts to locale changes', async () => {
    const i18n = createTestI18n()
    const wrapper = mount(ChatMessages, {
      props: { messages: [] },
      global: { plugins: [i18n] },
    })

    expect(wrapper.get('section').attributes('aria-label')).toBe('Conversation messages')
    expect(wrapper.get('h1').text()).toBe('Ask better.Go deeper.')
    expect(wrapper.get('svg.chat-messages__art-cross').attributes('aria-hidden')).toBe('true')
    expect(wrapper.get('.chat-messages__coordinate').text()).toBe('FIG. 01 / THE SPACE BETWEEN')
    expect(wrapper.get('.chat-messages__description').text()).toContain(
      'Connect your knowledge. Explore your tools.',
    )

    i18n.global.locale.value = 'de'
    await nextTick()

    expect(wrapper.get('section').attributes('aria-label')).toBe('Unterhaltungsnachrichten')
    expect(wrapper.get('h1').text()).toBe('Besser fragen.Tiefer gehen.')
    expect(wrapper.get('.chat-messages__coordinate').text()).toBe('ABB. 01 / DER RAUM DAZWISCHEN')
    expect(wrapper.get('.chat-messages__description').text()).toContain(
      'Verbinde dein Wissen. Erkunde deine Werkzeuge.',
    )
  })

  it('renders the supplied messages instead of the welcome state', () => {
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

    expect(wrapper.find('.chat-messages__welcome').exists()).toBe(false)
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

  it('keeps new messages visible only while the reader is near the latest message', async () => {
    const scrollIntoView = vi.fn<() => void>()
    Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', {
      configurable: true,
      value: scrollIntoView,
    })

    const firstMessage: ChatMessageData = {
      id: 'message-1',
      role: 'user',
      content: 'First question',
      mode: 'plain',
      status: 'complete',
      sources: [],
    }
    const secondMessage: ChatMessageData = {
      id: 'message-2',
      role: 'assistant',
      content: 'First response',
      mode: 'plain',
      status: 'complete',
      sources: [],
    }
    const thirdMessage: ChatMessageData = {
      id: 'message-3',
      role: 'user',
      content: 'Follow-up question',
      mode: 'plain',
      status: 'complete',
      sources: [],
    }
    const wrapper = mount(ChatMessages, {
      props: { messages: [firstMessage] },
      global: { plugins: [createTestI18n()] },
    })
    const scrollContainer = wrapper.element.parentElement as HTMLElement

    scrollIntoView.mockClear()
    Object.defineProperties(scrollContainer, {
      clientHeight: { configurable: true, value: 200 },
      scrollHeight: { configurable: true, value: 500 },
      scrollTop: { configurable: true, value: 290, writable: true },
    })

    await wrapper.setProps({ messages: [firstMessage, secondMessage] })
    await nextTick()

    expect(scrollIntoView).toHaveBeenCalledOnce()

    scrollIntoView.mockClear()
    scrollContainer.scrollTop = 0

    await wrapper.setProps({ messages: [firstMessage, secondMessage, thirdMessage] })
    await nextTick()

    expect(scrollIntoView).not.toHaveBeenCalled()
  })
})
