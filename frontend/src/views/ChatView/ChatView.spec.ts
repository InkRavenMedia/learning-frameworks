import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { createI18n } from 'vue-i18n'
import { describe, expect, it } from 'vitest'

import ChatMessages from '@/components/chat/ChatMain/components/ChatMessages/ChatMessages.vue'
import ChatConversationSidebar from '@/components/chat/ChatConversationSidebar/ChatConversationSidebar.vue'
import ChatConversationList from '@/components/chat/ChatConversationSidebar/components/ChatConversationList/ChatConversationList.vue'
import { EVENTS } from '@/features/chat/conversation-sidebar-config'
import { createDemoConversations } from '@/features/chat/demo-data/conversations'
import de from '@/i18n/messages/de'
import en from '@/i18n/messages/en'

import ChatView from './ChatView.vue'

function createTestI18n(locale = 'en') {
  return createI18n({
    legacy: false,
    locale,
    fallbackLocale: 'en',
    messages: { en, de },
  })
}

describe('ChatView', () => {
  const [firstSample, secondSample] = createDemoConversations()

  if (!firstSample || !secondSample) {
    throw new Error('Chat View demo tests require two sample conversations')
  }

  it.each([
    { locale: 'en', title: 'New exploration' },
    { locale: 'de', title: 'Neue Erkundung' },
  ])('displays the default conversation title in $locale', ({ locale, title }) => {
    const wrapper = mount(ChatView, {
      global: { plugins: [createTestI18n(locale)] },
    })

    expect(wrapper.get('.chat-conversation-sidebar__item').text()).toBe(title)
    expect(wrapper.findAll('.chat-conversation-sidebar__item')).toHaveLength(3)
    expect(wrapper.get('.chat-conversation-sidebar__item:nth-child(3)').text()).toBe(
      secondSample.title,
    )
    expect(wrapper.getComponent(ChatMessages).props('messages')).toEqual([])
    expect(wrapper.find('.chat-messages__welcome').exists()).toBe(true)
    expect(wrapper.find('.chat-suggestions').exists()).toBe(true)
    expect(wrapper.findAll('.chat-message')).toHaveLength(0)

    wrapper.unmount()
  })

  it('updates the default title on locale changes without resetting the conversation', async () => {
    const i18n = createTestI18n()
    const wrapper = mount(ChatView, {
      global: { plugins: [i18n] },
    })
    const startupId = wrapper.getComponent(ChatConversationSidebar).props('activeId')

    await wrapper.get('textarea').setValue('My original message')
    await wrapper.get('form').trigger('submit')

    i18n.global.locale.value = 'de'
    await nextTick()

    expect(wrapper.get('.chat-conversation-sidebar__item').text()).toBe('Neue Erkundung')
    expect(wrapper.getComponent(ChatMessages).props('messages')).toEqual([
      expect.objectContaining({ role: 'user', content: 'My original message' }),
    ])
    expect(wrapper.get('.chat-conversation-sidebar__item:nth-child(3)').text()).toBe(
      secondSample.title,
    )
    expect(wrapper.getComponent(ChatConversationSidebar).props('activeId')).toBe(startupId)
    expect(wrapper.get('.chat-conversation-sidebar__item').classes()).toContain(
      'chat-conversation-sidebar__item--active',
    )

    i18n.global.locale.value = 'en'
    await nextTick()

    expect(wrapper.get('.chat-conversation-sidebar__item').text()).toBe('New exploration')

    wrapper.unmount()
  })

  it('fills the draft from a suggestion and submits it in the selected mode', async () => {
    const wrapper = mount(ChatView, {
      global: { plugins: [createTestI18n()] },
    })

    expect(wrapper.find('.chat-messages__welcome').exists()).toBe(true)
    await wrapper.get('.chat-suggestions__item').trigger('click')

    expect(wrapper.get<HTMLTextAreaElement>('textarea').element.value).toBe(
      en.chat.suggestions.plain.rag,
    )
    expect(wrapper.findComponent(ChatMessages).props('messages')).toEqual([])

    await wrapper.get<HTMLInputElement>('input[value="documents"]').setValue()
    await wrapper.get('form').trigger('submit')

    expect(wrapper.findComponent(ChatMessages).props('messages')).toEqual([
      expect.objectContaining({ content: en.chat.suggestions.plain.rag, mode: 'documents' }),
    ])
    expect(wrapper.get<HTMLTextAreaElement>('textarea').element.value).toBe('')
    expect(wrapper.find('.chat-suggestions').exists()).toBe(false)
    expect(wrapper.find('.chat-messages__welcome').exists()).toBe(false)

    wrapper.unmount()
  })

  it('switches histories through sidebar clicks without clearing the draft or mode', async () => {
    const wrapper = mount(ChatView, {
      global: { plugins: [createTestI18n()] },
    })

    await wrapper.get('textarea').setValue('Unfinished draft')
    await wrapper.get<HTMLInputElement>('input[value="tools"]').setValue()
    await wrapper.get('.chat-conversation-sidebar__item:nth-child(3)').trigger('click')

    expect(wrapper.getComponent(ChatConversationSidebar).props('activeId')).toBe(secondSample.id)
    expect(wrapper.getComponent(ChatMessages).props('messages')).toEqual(secondSample.messages)
    expect(
      wrapper.get('.chat-conversation-sidebar__item:nth-child(3)').attributes('aria-current'),
    ).toBe('true')
    expect(
      wrapper.get('.chat-conversation-sidebar__item').attributes('aria-current'),
    ).toBeUndefined()
    expect(wrapper.get<HTMLTextAreaElement>('textarea').element.value).toBe('Unfinished draft')
    expect(wrapper.get<HTMLInputElement>('input[value="tools"]').element.checked).toBe(true)

    await wrapper.get('.chat-conversation-sidebar__item:nth-child(2)').trigger('click')

    expect(wrapper.getComponent(ChatMessages).props('messages')).toEqual(firstSample.messages)
    expect(wrapper.getComponent(ChatConversationSidebar).props('activeId')).toBe(firstSample.id)
    expect(wrapper.find('.chat-messages__welcome').exists()).toBe(false)
    expect(wrapper.find('.chat-suggestions').exists()).toBe(false)

    await wrapper.get('.chat-conversation-sidebar__item').trigger('click')

    expect(wrapper.getComponent(ChatMessages).props('messages')).toEqual([])
    expect(wrapper.find('.chat-messages__welcome').exists()).toBe(true)
    expect(wrapper.find('.chat-suggestions').exists()).toBe(true)

    wrapper.unmount()
  })

  it('keeps messages submitted to each conversation in that conversation only', async () => {
    const wrapper = mount(ChatView, {
      global: { plugins: [createTestI18n()] },
    })

    await wrapper.get('.chat-conversation-sidebar__item:nth-child(2)').trigger('click')
    await wrapper.get('textarea').setValue('Message for the first conversation')
    await wrapper.get('form').trigger('submit')

    const expectedFirstHistory = [
      ...firstSample.messages,
      expect.objectContaining({ content: 'Message for the first conversation', mode: 'plain' }),
    ]
    expect(wrapper.getComponent(ChatMessages).props('messages')).toEqual(expectedFirstHistory)

    await wrapper.get('.chat-conversation-sidebar__item:nth-child(3)').trigger('click')

    expect(wrapper.getComponent(ChatMessages).props('messages')).toEqual(secondSample.messages)

    await wrapper.get<HTMLInputElement>('input[value="documents"]').setValue()
    await wrapper.get('textarea').setValue('Message for the second conversation')
    await wrapper.get('form').trigger('submit')

    const expectedSecondHistory = [
      ...secondSample.messages,
      expect.objectContaining({
        content: 'Message for the second conversation',
        mode: 'documents',
      }),
    ]
    expect(wrapper.getComponent(ChatMessages).props('messages')).toEqual(expectedSecondHistory)
    expect(wrapper.get<HTMLTextAreaElement>('textarea').element.value).toBe('')

    await wrapper.get('.chat-conversation-sidebar__item:nth-child(2)').trigger('click')

    expect(wrapper.getComponent(ChatMessages).props('messages')).toEqual(expectedFirstHistory)

    await wrapper.get('.chat-conversation-sidebar__item:nth-child(3)').trigger('click')

    expect(wrapper.getComponent(ChatMessages).props('messages')).toEqual(expectedSecondHistory)

    wrapper.unmount()
  })

  it('preserves the new startup chat separately from sample conversations', async () => {
    const wrapper = mount(ChatView, {
      global: { plugins: [createTestI18n()] },
    })

    await wrapper.get('textarea').setValue('My fresh conversation')
    await wrapper.get('form').trigger('submit')

    const expectedHistory = [expect.objectContaining({ content: 'My fresh conversation' })]
    expect(wrapper.getComponent(ChatMessages).props('messages')).toEqual(expectedHistory)
    expect(wrapper.find('.chat-messages__welcome').exists()).toBe(false)

    await wrapper.get('.chat-conversation-sidebar__item:nth-child(2)').trigger('click')

    expect(wrapper.getComponent(ChatMessages).props('messages')).toEqual(firstSample.messages)

    await wrapper.get('.chat-conversation-sidebar__item').trigger('click')

    expect(wrapper.getComponent(ChatMessages).props('messages')).toEqual(expectedHistory)

    wrapper.unmount()
  })

  it('ignores selection events for an unknown conversation', async () => {
    const wrapper = mount(ChatView, {
      global: { plugins: [createTestI18n()] },
    })
    const startupId = wrapper.getComponent(ChatConversationSidebar).props('activeId')

    wrapper.getComponent(ChatConversationList).vm.$emit(EVENTS.open, 'missing-conversation')
    await nextTick()

    expect(wrapper.getComponent(ChatConversationSidebar).props('activeId')).toBe(startupId)
    expect(wrapper.getComponent(ChatMessages).props('messages')).toEqual([])

    wrapper.unmount()
  })
})
