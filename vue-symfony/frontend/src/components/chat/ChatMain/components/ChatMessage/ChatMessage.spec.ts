import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { createI18n } from 'vue-i18n'
import { describe, expect, it } from 'vitest'

import de from '@/i18n/messages/de'
import en from '@/i18n/messages/en'
import type { ChatMessageData, ChatMessageStatus, ChatSource } from '@/types/chat'

import ChatMessage from './ChatMessage.vue'

function createTestI18n() {
  return createI18n({
    legacy: false,
    locale: 'en',
    fallbackLocale: 'en',
    messages: { en, de },
  })
}

describe('ChatMessage', () => {
  it('updates presentation attributes when the supplied message changes', async () => {
    const message: ChatMessageData = {
      id: 'message-1',
      role: 'assistant',
      content: 'Example response',
      mode: 'plain',
      status: 'pending',
      sources: [],
    }
    const wrapper = mount(ChatMessage, {
      props: { message },
      global: { plugins: [createTestI18n()] },
    })

    expect(wrapper.classes()).toContain('chat-message--assistant')
    expect(wrapper.classes()).toContain('chat-message--pending')
    expect(wrapper.get('.chat-message__header [translate="no"]').text()).toBe('AI LAB')

    await wrapper.setProps({ message: { ...message, role: 'user', status: 'complete' } })

    expect(wrapper.classes()).toContain('chat-message')
    expect(wrapper.classes()).toContain('chat-message--user')
    expect(wrapper.classes()).toContain('chat-message--complete')
    expect(wrapper.classes()).not.toContain('chat-message--assistant')
    expect(wrapper.classes()).not.toContain('chat-message--pending')
    expect(wrapper.find('[translate]').exists()).toBe(false)
    expect(wrapper.find('.chat-message__mode').exists()).toBe(false)
    expect(wrapper.find('[role="status"]').exists()).toBe(false)

    wrapper.unmount()
  })

  it('localizes message labels and reacts to locale changes', async () => {
    const message: ChatMessageData = {
      id: 'message-1',
      role: 'assistant',
      content: 'Example response',
      mode: 'tools',
      status: 'pending',
      sources: [],
    }
    const i18n = createTestI18n()
    const wrapper = mount(ChatMessage, {
      props: { message },
      global: { plugins: [i18n] },
    })

    expect(wrapper.get('.chat-message__header').text()).toContain('AI LAB')
    expect(wrapper.find('.chat-message__avatar svg').exists()).toBe(true)
    expect(wrapper.get('.chat-message__avatar').attributes('aria-hidden')).toBe('true')
    expect(wrapper.get('.chat-message__mode').text()).toBe('DEMO / Tools')
    expect(wrapper.get('[role="status"]').attributes('aria-live')).toBe('polite')
    expect(wrapper.get('[role="status"]').text()).toContain('Preparing demo response…')

    i18n.global.locale.value = 'de'
    await nextTick()

    expect(wrapper.get('.chat-message__mode').text()).toBe('DEMO / Werkzeuge')
    expect(wrapper.get('[role="status"]').text()).toContain('Demo-Antwort wird vorbereitet…')
  })

  it('localizes the user author label', async () => {
    const message: ChatMessageData = {
      id: 'message-2',
      role: 'user',
      content: 'Example question',
      mode: 'plain',
      status: 'complete',
      sources: [],
    }
    const i18n = createTestI18n()
    const wrapper = mount(ChatMessage, {
      props: { message },
      global: { plugins: [i18n] },
    })

    expect(wrapper.get('.chat-message__header').text()).toContain('YOU')

    i18n.global.locale.value = 'de'
    await nextTick()

    expect(wrapper.get('.chat-message__header').text()).toContain('DU')
  })

  it.each<[Exclude<ChatMessageStatus, 'complete'>, string]>([
    ['pending', 'Preparing demo response…'],
    ['cancelled', 'Response cancelled.'],
    ['failed', 'Response failed. Try again.'],
    ['rejected', 'Response could not be provided. Revise your message and try again.'],
  ])('renders localized feedback for the %s status', (status, expectedLabel) => {
    const message: ChatMessageData = {
      id: `message-${status}`,
      role: 'assistant',
      content: 'Example response',
      mode: 'plain',
      status,
      sources: [],
    }
    const wrapper = mount(ChatMessage, {
      props: { message },
      global: { plugins: [createTestI18n()] },
    })

    expect(wrapper.get('[role="status"]').text()).toContain(expectedLabel)
  })

  it('renders sources as accessible controls and emits the selected source', async () => {
    const source: ChatSource = {
      id: 'source-1',
      name: 'A document with a very long source name that must remain readable',
      order: 3,
      text: 'A saved excerpt',
      revision: 1,
    }
    const message: ChatMessageData = {
      id: 'message-with-source',
      role: 'assistant',
      content: 'Example response',
      mode: 'documents',
      status: 'complete',
      sources: [source],
    }
    const wrapper = mount(ChatMessage, {
      props: { message },
      global: { plugins: [createTestI18n()] },
    })

    expect(wrapper.get('ul').attributes('aria-label')).toBe('Message sources')
    expect(wrapper.get('button').text()).toContain('Chunk 3')

    await wrapper.get('button').trigger('click')

    expect(wrapper.emitted('selectSource')).toEqual([[source]])
  })
})
