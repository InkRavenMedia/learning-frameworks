import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { describe, expect, it } from 'vitest'
import { createI18n } from 'vue-i18n'

import en from '@/i18n/messages/en'
import de from '@/i18n/messages/de'

import { HEADER_EVENTS } from '@/features/header/header-config'
import HeaderMobileMenuTrigger from './HeaderMobileMenuTrigger.vue'

describe('HeaderMobileMenuTrigger', () => {
  it('requests the mobile menu and translates its accessible label', async () => {
    const i18n = createI18n({ legacy: false, locale: 'en', messages: { en, de } })
    const wrapper = mount(HeaderMobileMenuTrigger, { global: { plugins: [i18n] } })
    const button = wrapper.get('button')

    expect(button.attributes('aria-label')).toBe('Open navigation menu')
    expect(button.attributes('aria-haspopup')).toBe('dialog')
    await button.trigger('click')
    expect(wrapper.emitted(HEADER_EVENTS.openMobileMenu)).toEqual([[]])

    i18n.global.locale.value = 'de'
    await nextTick()
    expect(button.attributes('aria-label')).toBe('Navigationsmenü öffnen')
    wrapper.unmount()
  })

  it('reflects the parent-provided menu state and controlled element', async () => {
    const i18n = createI18n({ legacy: false, locale: 'en', messages: { en } })
    const wrapper = mount(HeaderMobileMenuTrigger, { global: { plugins: [i18n] } })
    const button = wrapper.get('button')

    expect(button.attributes('aria-expanded')).toBe('false')
    expect(button.attributes('aria-controls')).toBeUndefined()

    await wrapper.setProps({ expanded: true, controls: 'mobile-menu' })
    expect(button.attributes('aria-expanded')).toBe('true')
    expect(button.attributes('aria-controls')).toBe('mobile-menu')
    wrapper.unmount()
  })
})
