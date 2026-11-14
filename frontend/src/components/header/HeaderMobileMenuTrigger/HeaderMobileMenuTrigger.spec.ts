import { mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { nextTick } from 'vue'
import { describe, expect, it } from 'vitest'
import { createI18n } from 'vue-i18n'

import en from '@/i18n/messages/en'
import de from '@/i18n/messages/de'

import { MOBILE_MENU_ID } from '@/features/header/header-config'
import { MODAL_NAME, useModalStore } from '@/stores/modals'
import Header from '../Header/Header.vue'
import HeaderMobileMenuTrigger from './HeaderMobileMenuTrigger.vue'

describe('HeaderMobileMenuTrigger', () => {
  it('displays the translated label provided by the header', async () => {
    const i18n = createI18n({ legacy: false, locale: 'en', messages: { en, de } })
    const wrapper = mount(Header, {
      global: {
        plugins: [createPinia(), i18n],
        stubs: { HeaderLogo: true, HeaderNavigation: true, HeaderSettings: true },
      },
    })
    const button = wrapper.get('.header-mobile-menu-trigger')

    expect(button.attributes('aria-label')).toBe('Open navigation menu')
    expect(button.attributes('aria-haspopup')).toBe('dialog')

    i18n.global.locale.value = 'de'
    await nextTick()
    expect(button.attributes('aria-label')).toBe('Navigationsmenü öffnen')
    wrapper.unmount()
  })

  it('opens the mobile menu through the shared store and reflects its expanded state', async () => {
    const pinia = createPinia()
    const wrapper = mount(HeaderMobileMenuTrigger, {
      props: { label: 'Open navigation menu' },
      global: { plugins: [pinia] },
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
