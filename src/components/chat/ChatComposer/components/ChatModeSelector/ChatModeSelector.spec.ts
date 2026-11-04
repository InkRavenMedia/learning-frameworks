import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { createI18n } from 'vue-i18n'
import { describe, expect, it } from 'vitest'

import de from '@/i18n/messages/de'
import en from '@/i18n/messages/en'

import ChatModeSelector from './ChatModeSelector.vue'

function createTestI18n(locale: 'en' | 'de' = 'en') {
  return createI18n({
    legacy: false,
    locale,
    fallbackLocale: 'en',
    messages: { en, de },
  })
}

describe('ChatModeSelector', () => {
  it('renders localized mode labels and reacts to locale changes', async () => {
    const i18n = createTestI18n()
    const wrapper = mount(ChatModeSelector, {
      global: { plugins: [i18n] },
    })

    expect(wrapper.element.tagName).toBe('FIELDSET')
    expect(wrapper.get('legend').text()).toBe('Conversation mode')
    expect(wrapper.findAll('.chat-mode-selector__label').map((label) => label.text())).toEqual([
      'Plain chat',
      'Documents',
      'Tools',
    ])

    i18n.global.locale.value = 'de'
    await nextTick()

    expect(wrapper.get('legend').text()).toBe('Unterhaltungsmodus')
    expect(wrapper.findAll('.chat-mode-selector__label').map((label) => label.text())).toEqual([
      'Einfacher Chat',
      'Dokumente',
      'Werkzeuge',
    ])
  })

  it('emits the selected mode and reflects the controlled active state', async () => {
    const wrapper = mount(ChatModeSelector, {
      props: { modelValue: 'plain' },
      global: { plugins: [createTestI18n()] },
    })
    const plainInput = wrapper.get<HTMLInputElement>('input[value="plain"]')
    const documentsInput = wrapper.get<HTMLInputElement>('input[value="documents"]')

    expect(plainInput.element.checked).toBe(true)
    expect(documentsInput.element.checked).toBe(false)

    await documentsInput.setValue()

    expect(wrapper.emitted('update:modelValue')).toEqual([['documents']])

    await wrapper.setProps({ modelValue: 'documents' })

    expect(plainInput.element.checked).toBe(false)
    expect(documentsInput.element.checked).toBe(true)
  })

  it('disables every radio through its fieldset', () => {
    const wrapper = mount(ChatModeSelector, {
      props: { disabled: true },
      global: { plugins: [createTestI18n()] },
    })

    expect(wrapper.get('fieldset').attributes('disabled')).toBeDefined()

    for (const modeInput of wrapper.findAll('input[type="radio"]')) {
      expect(modeInput.element.matches(':disabled')).toBe(true)
    }
  })
})
