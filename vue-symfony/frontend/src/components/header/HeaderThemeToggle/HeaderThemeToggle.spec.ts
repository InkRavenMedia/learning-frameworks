import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createI18n } from 'vue-i18n'

import { initializeTheme } from '@/features/theme/use-theme'
import en from '@/i18n/messages/en'
import de from '@/i18n/messages/de'

import HeaderSettings from '../HeaderSettings/HeaderSettings.vue'

beforeEach(() => {
  localStorage.clear()
  initializeTheme()
})

afterEach(() => {
  localStorage.clear()
  initializeTheme()
})

describe('HeaderThemeToggle', () => {
  it('switches themes with a translated label and an accurate checked state', async () => {
    const i18n = createI18n({ legacy: false, locale: 'en', messages: { en, de } })
    const wrapper = mount(HeaderSettings, { global: { plugins: [i18n] } })
    const button = wrapper.get('[role="switch"]')

    expect(button.attributes('aria-checked')).toBe('true')
    expect(button.attributes('aria-label')).toBe('Dark mode')
    expect(button.attributes('title')).toBe('Switch to light mode')

    await button.trigger('click')
    expect(button.attributes('aria-checked')).toBe('false')
    expect(button.attributes('title')).toBe('Switch to dark mode')
    expect(document.documentElement.dataset.theme).toBe('light')

    i18n.global.locale.value = 'de'
    await nextTick()
    expect(button.attributes('aria-label')).toBe('Dunkler Modus')
    expect(button.attributes('title')).toBe('Zum dunklen Modus wechseln')

    await button.trigger('click')
    expect(button.attributes('aria-checked')).toBe('true')
    expect(document.documentElement.dataset.theme).toBe('dark')
    wrapper.unmount()
  })
})
