import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { createI18n } from 'vue-i18n'
import { describe, expect, it } from 'vitest'

import de from '@/i18n/messages/de'
import en from '@/i18n/messages/en'

import ChatConversationSidebar from './ChatConversationSidebar.vue'

function createTestI18n() {
  return createI18n({
    legacy: false,
    locale: 'en',
    fallbackLocale: 'en',
    messages: { en, de },
  })
}

const conversations = [{ id: 'conversation-1', title: 'Project discussion' }]

describe('ChatConversationSidebar', () => {
  it('localizes its interface and reacts to locale changes', async () => {
    const i18n = createTestI18n()
    const wrapper = mount(ChatConversationSidebar, {
      props: { conversations, activeId: 'conversation-1' },
      global: { plugins: [i18n] },
    })

    expect(wrapper.get('aside').attributes('aria-label')).toBe('Conversation history')
    expect(wrapper.get('.chat-conversation-sidebar__heading').text()).toContain('YOUR SPACE')
    expect(wrapper.get('.chat-conversation-sidebar__new').text()).toContain('New exploration')
    expect(wrapper.get('.chat-conversation-sidebar__actions').text()).toContain('Rename')
    expect(wrapper.get('.chat-conversation-sidebar__note').text()).toContain(
      'Your files stay in this browser.',
    )

    i18n.global.locale.value = 'de'
    await nextTick()

    expect(wrapper.get('aside').attributes('aria-label')).toBe('Unterhaltungsverlauf')
    expect(wrapper.get('.chat-conversation-sidebar__heading').text()).toContain('DEIN BEREICH')
    expect(wrapper.get('.chat-conversation-sidebar__new').text()).toContain('Neue Erkundung')
    expect(wrapper.get('.chat-conversation-sidebar__actions').text()).toContain('Umbenennen')
    expect(wrapper.get('.chat-conversation-sidebar__note').text()).toContain(
      'Deine Dateien bleiben in diesem Browser.',
    )
  })

  it('keeps conversation titles as parent-supplied data', () => {
    const wrapper = mount(ChatConversationSidebar, {
      props: { conversations, activeId: 'conversation-1' },
      global: { plugins: [createTestI18n()] },
    })

    expect(wrapper.get('.chat-conversation-sidebar__item').text()).toContain('Project discussion')
  })

  it('uses a decorative icon for the new-conversation action', () => {
    const wrapper = mount(ChatConversationSidebar, {
      props: { conversations, activeId: 'conversation-1' },
      global: { plugins: [createTestI18n()] },
    })

    const newConversationButton = wrapper.get('.chat-conversation-sidebar__new')

    expect(newConversationButton.text()).toBe('New exploration')
    expect(newConversationButton.get('svg').attributes('aria-hidden')).toBe('true')
  })

  it('forwards events from its private conversation-list component', async () => {
    const wrapper = mount(ChatConversationSidebar, {
      props: { conversations, activeId: 'conversation-1' },
      global: { plugins: [createTestI18n()] },
    })

    await wrapper.get('.chat-conversation-sidebar__item').trigger('click')
    await wrapper.get('.chat-conversation-sidebar__actions button:first-child').trigger('click')
    await wrapper.get('.chat-conversation-sidebar__actions button:last-child').trigger('click')

    expect(wrapper.emitted('open')).toEqual([['conversation-1']])
    expect(wrapper.emitted('rename')).toHaveLength(1)
    expect(wrapper.emitted('delete')).toHaveLength(1)
  })

  it('emits the new-conversation event without a payload', async () => {
    const wrapper = mount(ChatConversationSidebar, {
      props: { conversations, activeId: 'conversation-1' },
      global: { plugins: [createTestI18n()] },
    })

    await wrapper.get('.chat-conversation-sidebar__new').trigger('click')

    expect(wrapper.emitted('new')).toEqual([[]])
  })

  it('uses decorative icons in the local-workspace note', () => {
    const wrapper = mount(ChatConversationSidebar, {
      props: { conversations, activeId: 'conversation-1' },
      global: { plugins: [createTestI18n()] },
    })

    const noteIcons = wrapper.findAll('.chat-conversation-sidebar__note svg')

    expect(noteIcons).toHaveLength(2)
    expect(noteIcons.every((icon) => icon.attributes('aria-hidden') === 'true')).toBe(true)
  })

  it('uses a decorative conversation icon for each list item', () => {
    const wrapper = mount(ChatConversationSidebar, {
      props: { conversations, activeId: 'conversation-1' },
      global: { plugins: [createTestI18n()] },
    })

    const conversationIcon = wrapper.get('.chat-conversation-sidebar__item-icon')

    expect(conversationIcon.element.tagName).toBe('svg')
    expect(conversationIcon.attributes('aria-hidden')).toBe('true')
  })

  it('marks only the active conversation as current and follows parent selection', async () => {
    const wrapper = mount(ChatConversationSidebar, {
      props: {
        conversations: [...conversations, { id: 'conversation-2', title: 'Another discussion' }],
        activeId: 'conversation-1',
      },
      global: { plugins: [createTestI18n()] },
    })

    const conversationButtons = wrapper.findAll('.chat-conversation-sidebar__item')

    expect(conversationButtons[0]!.attributes('aria-current')).toBe('true')
    expect(conversationButtons[1]!.attributes('aria-current')).toBeUndefined()
    expect(conversationButtons[0]!.classes()).toContain('chat-conversation-sidebar__item--active')
    expect(conversationButtons[1]!.classes()).not.toContain(
      'chat-conversation-sidebar__item--active',
    )

    await conversationButtons[1]!.trigger('click')

    expect(wrapper.emitted('open')).toEqual([['conversation-2']])
    expect(conversationButtons[0]!.attributes('aria-current')).toBe('true')
    expect(conversationButtons[1]!.attributes('aria-current')).toBeUndefined()

    await wrapper.setProps({ activeId: 'conversation-2' })

    expect(conversationButtons[0]!.attributes('aria-current')).toBeUndefined()
    expect(conversationButtons[1]!.attributes('aria-current')).toBe('true')
    expect(conversationButtons[0]!.classes()).not.toContain(
      'chat-conversation-sidebar__item--active',
    )
    expect(conversationButtons[1]!.classes()).toContain('chat-conversation-sidebar__item--active')
    expect(wrapper.findAll('[aria-current="true"]')).toHaveLength(1)

    await wrapper.setProps({ activeId: '' })

    expect(wrapper.findAll('[aria-current]')).toHaveLength(0)
    expect(wrapper.findAll('.chat-conversation-sidebar__item--active')).toHaveLength(0)
    expect(
      conversationButtons.every((button) =>
        button.classes().includes('chat-conversation-sidebar__item'),
      ),
    ).toBe(true)
  })
})
