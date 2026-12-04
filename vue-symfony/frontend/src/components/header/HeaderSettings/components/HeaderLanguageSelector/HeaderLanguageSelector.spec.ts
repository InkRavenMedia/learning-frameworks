import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createI18n } from 'vue-i18n'

import { resolveInitialLocale } from '@/i18n/locale'
import de from '@/i18n/messages/de'
import en from '@/i18n/messages/en'

import HeaderLanguageSelector from './HeaderLanguageSelector.vue'

const originalDocumentLanguage = document.documentElement.lang

afterEach(() => {
  vi.restoreAllMocks()
  localStorage.clear()
  document.documentElement.lang = originalDocumentLanguage
})

describe('HeaderLanguageSelector', () => {
  it('switches the active language, updates the document, and remembers the choice', async () => {
    const i18n = createI18n({ legacy: false, locale: 'en', messages: { en, de } })
    const wrapper = mount(HeaderLanguageSelector, { global: { plugins: [i18n] } })

    await wrapper.get('[role="combobox"]').trigger('click')
    await wrapper.findAll('[role="option"]')[1]!.trigger('click')

    expect(i18n.global.locale.value).toBe('de')
    expect(wrapper.get('[role="combobox"]').attributes('aria-label')).toBe('Sprache')
    expect(document.documentElement.lang).toBe('de')
    expect(localStorage.getItem('ai-lab.locale')).toBe('de')
    expect(resolveInitialLocale()).toBe('de')

    await wrapper.get('[role="combobox"]').trigger('click')
    await wrapper.findAll('[role="option"]')[0]!.trigger('click')

    expect(i18n.global.locale.value).toBe('en')
    expect(wrapper.get('[role="combobox"]').attributes('aria-label')).toBe('Language')
    expect(document.documentElement.lang).toBe('en')
    expect(resolveInitialLocale()).toBe('en')
    wrapper.unmount()
  })

  it('still switches language when browser storage is unavailable', async () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Storage unavailable')
    })
    const i18n = createI18n({ legacy: false, locale: 'en', messages: { en, de } })
    const wrapper = mount(HeaderLanguageSelector, { global: { plugins: [i18n] } })

    await wrapper.get('[role="combobox"]').trigger('click')
    await wrapper.findAll('[role="option"]')[1]!.trigger('click')

    expect(i18n.global.locale.value).toBe('de')
    expect(document.documentElement.lang).toBe('de')
    wrapper.unmount()
  })
})
