import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { createI18n } from 'vue-i18n'
import { describe, expect, it } from 'vitest'

import de from '@/i18n/messages/de'
import en from '@/i18n/messages/en'

import ChatComposer from './ChatComposer.vue'

function createTestI18n() {
  return createI18n({
    legacy: false,
    locale: 'en',
    fallbackLocale: 'en',
    messages: { en, de },
  })
}

describe('ChatComposer', () => {
  it('gives each instance a unique input ID linked to its label', () => {
    const wrapper = mount(
      {
        components: { ChatComposer },
        template: '<div><ChatComposer /><ChatComposer /></div>',
      },
      { global: { plugins: [createTestI18n()] } },
    )
    const composers = wrapper.findAllComponents(ChatComposer)
    const inputIds = composers.map((composer) => composer.get('textarea').attributes('id'))

    expect(new Set(inputIds).size).toBe(2)

    for (const composer of composers) {
      const inputId = composer.get('textarea').attributes('id')

      expect(inputId).toBeTruthy()
      expect(composer.get('label.chat-composer__label').attributes('for')).toBe(inputId)
    }

    wrapper.unmount()
  })

  it('reacts to mode and locale changes when displaying its placeholder', async () => {
    const i18n = createTestI18n()
    const wrapper = mount(ChatComposer, {
      props: { mode: 'plain' },
      global: { plugins: [i18n] },
    })
    const input = wrapper.get('textarea')

    expect(input.attributes('name')).toBe('message')
    expect(input.attributes('autocomplete')).toBe('off')
    expect(input.attributes('placeholder')).toBe('Start a conversation…')

    await wrapper.setProps({ mode: 'documents' })

    expect(input.attributes('placeholder')).toBe('Ask something of your knowledge…')

    i18n.global.locale.value = 'de'
    await nextTick()

    expect(input.attributes('placeholder')).toBe('Stelle eine Frage zu deinem Wissen…')
  })

  it('localizes its accessible text, controls, and disclaimer', async () => {
    const i18n = createTestI18n()
    const wrapper = mount(ChatComposer, {
      global: { plugins: [i18n] },
    })

    expect(wrapper.get('form').attributes('aria-label')).toBe('Message composer')
    expect(wrapper.get('.chat-composer__label').text()).toBe('Your message')
    expect(wrapper.get('.chat-composer__hint').text()).toBe('↵ SEND / SHIFT + ↵ NEW LINE')
    expect(wrapper.get('.chat-composer__send').text()).toBe('Send')
    expect(wrapper.get('.chat-composer__send-icon').attributes('aria-hidden')).toBe('true')
    expect(wrapper.get('.chat-composer__disclaimer').text()).toContain(
      'Simulated AI. Real curiosity. No model is connected.',
    )
    expect(wrapper.get('.chat-composer__disclaimer').text()).toContain('LOCAL / PRIVATE')

    i18n.global.locale.value = 'de'
    await nextTick()

    expect(wrapper.get('form').attributes('aria-label')).toBe('Nachricht verfassen')
    expect(wrapper.get('.chat-composer__label').text()).toBe('Deine Nachricht')
    expect(wrapper.get('.chat-composer__hint').text()).toBe('↵ SENDEN / UMSCHALT + ↵ NEUE ZEILE')
    expect(wrapper.get('.chat-composer__send').text()).toBe('Senden')
    expect(wrapper.get('.chat-composer__disclaimer').text()).toContain(
      'Simulierte KI. Echte Neugier. Es ist kein Modell verbunden.',
    )
    expect(wrapper.get('.chat-composer__disclaimer').text()).toContain('LOKAL / PRIVAT')
  })

  it('updates both models and emits submit for a non-empty draft', async () => {
    const i18n = createTestI18n()
    const wrapper = mount(ChatComposer, {
      attachTo: document.body,
      props: {
        modelValue: '',
        mode: 'plain',
      },
      global: { plugins: [i18n] },
    })

    await wrapper.get('textarea').setValue('Explain Vue models')
    await wrapper.get<HTMLInputElement>('input[value="documents"]').setValue()
    const sendButton = wrapper.get<HTMLButtonElement>('.chat-composer__send')

    expect(sendButton.attributes('type')).toBe('submit')
    expect(sendButton.element.form).toBe(wrapper.get('form').element)

    await sendButton.trigger('click')

    expect(wrapper.emitted('update:modelValue')).toEqual([['Explain Vue models']])
    expect(wrapper.emitted('update:mode')).toEqual([['documents']])
    expect(wrapper.emitted('submit')).toHaveLength(1)
    wrapper.unmount()
  })

  it('disables every control and prevents submission when disabled', async () => {
    const wrapper = mount(ChatComposer, {
      props: {
        disabled: true,
        modelValue: 'A ready message',
      },
      global: { plugins: [createTestI18n()] },
    })

    expect(wrapper.get('textarea').attributes('disabled')).toBeDefined()
    expect(wrapper.get('.chat-composer__send').attributes('disabled')).toBeDefined()

    for (const modeInput of wrapper.findAll('input[type="radio"]')) {
      expect(modeInput.element.matches(':disabled')).toBe(true)
    }

    await wrapper.get('form').trigger('submit')

    expect(wrapper.emitted('submit')).toBeUndefined()
  })

  it('does not submit a whitespace-only draft', async () => {
    const wrapper = mount(ChatComposer, {
      global: { plugins: [createTestI18n()] },
    })

    await wrapper.get('textarea').setValue('   ')
    await wrapper.get('form').trigger('submit')

    expect(wrapper.get('.chat-composer__send').attributes('disabled')).toBeDefined()
    expect(wrapper.emitted('submit')).toBeUndefined()
  })

  it('submits with Enter but preserves modified and composing Enter behavior', async () => {
    const wrapper = mount(ChatComposer, {
      global: { plugins: [createTestI18n()] },
    })
    const input = wrapper.get('textarea')

    await input.setValue('A ready message')

    const enterEvent = new KeyboardEvent('keydown', {
      key: 'Enter',
      bubbles: true,
      cancelable: true,
    })
    input.element.dispatchEvent(enterEvent)
    await nextTick()

    expect(enterEvent.defaultPrevented).toBe(true)
    expect(wrapper.emitted('submit')).toHaveLength(1)

    const shiftEnterEvent = new KeyboardEvent('keydown', {
      key: 'Enter',
      shiftKey: true,
      bubbles: true,
      cancelable: true,
    })
    input.element.dispatchEvent(shiftEnterEvent)
    await nextTick()

    expect(shiftEnterEvent.defaultPrevented).toBe(false)
    expect(wrapper.emitted('submit')).toHaveLength(1)

    const composingEnterEvent = new KeyboardEvent('keydown', {
      key: 'Enter',
      isComposing: true,
      bubbles: true,
      cancelable: true,
    })
    input.element.dispatchEvent(composingEnterEvent)
    await nextTick()

    expect(composingEnterEvent.defaultPrevented).toBe(false)
    expect(wrapper.emitted('submit')).toHaveLength(1)
  })
})
