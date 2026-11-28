import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { createI18n } from 'vue-i18n'
import { describe, expect, it } from 'vitest'

import de from '@/i18n/messages/de'
import en from '@/i18n/messages/en'
import type { ChatMode } from '@/types/chat'

import ChatSuggestions from './ChatSuggestions.vue'

const modes: Array<{ mode: ChatMode; english: string; german: string }> = [
  {
    mode: 'plain',
    english: 'What is RAG, in simple terms?',
    german: 'Was ist RAG, einfach erklärt?',
  },
  {
    mode: 'documents',
    english: 'How does RAG turn documents into answers?',
    german: 'Wie verwandelt RAG Dokumente in Antworten?',
  },
  {
    mode: 'tools',
    english: 'List all documents in my library.',
    german: 'Liste alle Dokumente in meiner Bibliothek auf.',
  },
]

describe('ChatSuggestions', () => {
  it.each(modes)('reacts to locale changes in $mode mode', async ({ mode, english, german }) => {
    const i18n = createI18n({
      legacy: false,
      locale: 'en',
      fallbackLocale: 'en',
      messages: { en, de },
    })

    const wrapper = mount(ChatSuggestions, {
      props: { mode },
      global: { plugins: [i18n] },
    })

    expect(wrapper.get('button').text()).toContain(english)

    i18n.global.locale.value = 'de'
    await nextTick()

    expect(wrapper.get('button').text()).toContain(german)
  })

  it('emits the translated suggestion when selected', async () => {
    const i18n = createI18n({
      legacy: false,
      locale: 'de',
      fallbackLocale: 'en',
      messages: { en, de },
    })

    const wrapper = mount(ChatSuggestions, {
      props: { mode: 'plain' },
      global: { plugins: [i18n] },
    })

    await wrapper.get('button').trigger('click')

    expect(wrapper.emitted('select')).toEqual([['Was ist RAG, einfach erklärt?']])
  })

  it('keeps stable list identity and localizes the group label', async () => {
    const i18n = createI18n({
      legacy: false,
      locale: 'en',
      fallbackLocale: 'en',
      messages: { en, de },
    })

    const wrapper = mount(ChatSuggestions, {
      props: { mode: 'plain' },
      global: { plugins: [i18n] },
    })

    const firstButton = wrapper.get('button').element

    expect(wrapper.attributes('role')).toBe('group')
    expect(wrapper.attributes('aria-label')).toBe('Example questions')

    i18n.global.locale.value = 'de'
    await nextTick()

    expect(wrapper.attributes('aria-label')).toBe('Beispielfragen')
    expect(wrapper.get('button').element).toBe(firstButton)
  })
})
