import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { createI18n } from 'vue-i18n'
import { describe, expect, it } from 'vitest'

import de from '@/i18n/messages/de'
import en from '@/i18n/messages/en'
import type { ChatMode } from '@/types/chat'

import ChatContextSidebar from './ChatContextSidebar.vue'

function createTestI18n() {
  return createI18n({
    legacy: false,
    locale: 'en',
    fallbackLocale: 'en',
    messages: { en, de },
  })
}

const modeHeadings: Array<{ mode: ChatMode; english: string; german: string }> = [
  { mode: 'plain', english: 'Just theconversation.', german: 'Nur dasGespräch.' },
  {
    mode: 'documents',
    english: 'Context makesthe difference.',
    german: 'Kontext machtden Unterschied.',
  },
  {
    mode: 'tools',
    english: 'A little helpfrom your tools.',
    german: 'Ein wenig Hilfevon deinen Werkzeugen.',
  },
]

describe('ChatContextSidebar', () => {
  it.each(modeHeadings)(
    'localizes the $mode mode and reacts to locale changes',
    async ({ mode, english, german }) => {
      const i18n = createTestI18n()
      const wrapper = mount(ChatContextSidebar, {
        props: { mode, readyDocuments: 3, indexedChunks: 11 },
        global: { plugins: [i18n], stubs: { RouterLink: { template: '<a><slot /></a>' } } },
      })

      expect(wrapper.get('aside').attributes('aria-label')).toBe('How this mode works')
      expect(wrapper.get('h2').text()).toBe(english)
      expect(wrapper.get('.chat-context-sidebar__muted').text()).toBe('YOUR KNOWLEDGE')

      i18n.global.locale.value = 'de'
      await nextTick()

      expect(wrapper.get('aside').attributes('aria-label')).toBe('So funktioniert dieser Modus')
      expect(wrapper.get('h2').text()).toBe(german)
      expect(wrapper.get('.chat-context-sidebar__muted').text()).toBe('DEIN WISSEN')
    },
  )

  it('renders the supplied knowledge statistics', () => {
    const wrapper = mount(ChatContextSidebar, {
      props: { mode: 'plain', readyDocuments: 3, indexedChunks: 11 },
      global: {
        plugins: [createTestI18n()],
        stubs: { RouterLink: { template: '<a><slot /></a>' } },
      },
    })

    const statistics = wrapper.findAll('.chat-context-sidebar__stat')

    expect(statistics[0]?.text()).toContain('03')
    expect(statistics[1]?.text()).toContain('11')
  })

  it('reacts when the parent changes the active mode', async () => {
    const wrapper = mount(ChatContextSidebar, {
      props: { mode: 'plain' },
      global: {
        plugins: [createTestI18n()],
        stubs: { RouterLink: { template: '<a><slot /></a>' } },
      },
    })

    expect(wrapper.get('h2').text()).toBe('Just theconversation.')

    await wrapper.setProps({ mode: 'tools' })

    expect(wrapper.get('h2').text()).toBe('A little helpfrom your tools.')
    expect(wrapper.get('.chat-context-sidebar__notice').text()).toContain('MCP is simulated.')
  })

  it('uses decorative icons instead of text symbols', () => {
    const wrapper = mount(ChatContextSidebar, {
      props: { mode: 'plain' },
      global: {
        plugins: [createTestI18n()],
        stubs: { RouterLink: { template: '<a><slot /></a>' } },
      },
    })

    const icons = wrapper.findAll('svg')

    expect(icons).toHaveLength(3)
    expect(icons.every((icon) => icon.attributes('aria-hidden') === 'true')).toBe(true)
  })
})
