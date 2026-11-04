import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { createI18n } from 'vue-i18n'
import { describe, expect, it } from 'vitest'

import de from '@/i18n/messages/de'
import en from '@/i18n/messages/en'

import ChatHeader from './ChatHeader.vue'

function createTestI18n() {
  return createI18n({
    legacy: false,
    locale: 'en',
    fallbackLocale: 'en',
    messages: { en, de },
  })
}

describe('ChatHeader', () => {
  it('localizes its labels and reacts to locale changes', async () => {
    const i18n = createTestI18n()
    const wrapper = mount(ChatHeader, {
      global: { plugins: [i18n] },
    })

    expect(wrapper.get('.chat-header__eyebrow').text()).toContain('01 / THE CONVERSATION')
    expect(wrapper.get('.chat-header__model').text()).toContain('Demo model')
    expect(wrapper.get('svg.chat-header__cross').attributes('aria-hidden')).toBe('true')
    expect(wrapper.get('.chat-header__status-dot').attributes('aria-hidden')).toBe('true')

    i18n.global.locale.value = 'de'
    await nextTick()

    expect(wrapper.get('.chat-header__eyebrow').text()).toContain('01 / DAS GESPRÄCH')
    expect(wrapper.get('.chat-header__model').text()).toContain('Demo-Modell')
  })

  it('preserves an explicitly supplied model label', async () => {
    const i18n = createTestI18n()
    const wrapper = mount(ChatHeader, {
      props: { modelLabel: 'GPT model' },
      global: { plugins: [i18n] },
    })

    expect(wrapper.get('.chat-header__model').text()).toContain('GPT model')

    i18n.global.locale.value = 'de'
    await nextTick()

    expect(wrapper.get('.chat-header__model').text()).toContain('GPT model')
  })
})
