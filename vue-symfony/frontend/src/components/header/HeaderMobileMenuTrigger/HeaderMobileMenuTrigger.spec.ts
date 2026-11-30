import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { nextTick } from 'vue'
import { describe, expect, it } from 'vitest'
import { createI18n } from 'vue-i18n'

import en from '@/i18n/messages/en'
import de from '@/i18n/messages/de'

import { MOBILE_MENU_ID } from '@/features/header/header-config'
import { MODAL_NAME, useModalStore } from '@/stores/modals'
import HeaderMobileMenuTrigger from './HeaderMobileMenuTrigger.vue'

describe('HeaderMobileMenuTrigger', () => {
  it('translates its own label and tooltip when the language changes', async () => {
    const i18n = createI18n({ legacy: false, locale: 'en', messages: { en, de } })
    const wrapper = mount(HeaderMobileMenuTrigger, {
      global: { plugins: [createPinia(), i18n] },
    })
    const button = wrapper.get('button')

    expect(button.attributes('aria-label')).toBe('Open navigation menu')
    expect(button.attributes('title')).toBe('Open navigation menu')
    expect(button.attributes('aria-haspopup')).toBe('dialog')

    i18n.global.locale.value = 'de'
    await nextTick()
    expect(button.attributes('aria-label')).toBe('Navigationsmenü öffnen')
    expect(button.attributes('title')).toBe('Navigationsmenü öffnen')
    wrapper.unmount()
  })

  it('opens the mobile menu through the shared store and reflects its expanded state', async () => {
    const pinia = createPinia()
    const i18n = createI18n({ legacy: false, locale: 'en', messages: { en, de } })
    const wrapper = mount(HeaderMobileMenuTrigger, {
      global: { plugins: [pinia, i18n] },
    })
    const modals = useModalStore(pinia)
    const button = wrapper.get('button')

    expect(button.attributes('aria-expanded')).toBe('false')
    expect(button.attributes('aria-controls')).toBe(MOBILE_MENU_ID)

    await button.trigger('click')
    expect(modals.activeModal).toBe(MODAL_NAME.mobileMenu)
    expect(button.attributes('aria-expanded')).toBe('true')

    modals.close(MODAL_NAME.mobileMenu)
    await nextTick()
    expect(button.attributes('aria-expanded')).toBe('false')
    wrapper.unmount()
  })
})
