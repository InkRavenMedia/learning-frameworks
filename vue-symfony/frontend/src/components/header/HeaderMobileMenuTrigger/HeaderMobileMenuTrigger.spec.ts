import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { describe, expect, it } from 'vitest'
import { createI18n } from 'vue-i18n'

import en from '@/i18n/messages/en'
import de from '@/i18n/messages/de'

import HeaderMobileMenuTrigger from './HeaderMobileMenuTrigger.vue'

describe('HeaderMobileMenuTrigger', () => {
  it('translates its own label and tooltip when the language changes', async () => {
    const i18n = createI18n({ legacy: false, locale: 'en', messages: { en, de } })
    const wrapper = mount(HeaderMobileMenuTrigger, {
      props: { menuId: 'test-navigation-menu', isOpen: false },
      global: { plugins: [i18n] },
    })
    const button = wrapper.get('button')

    expect(button.attributes('aria-label')).toBe('Open navigation menu')
    expect(button.attributes('title')).toBe('Open navigation menu')

    i18n.global.locale.value = 'de'
    await nextTick()
    expect(button.attributes('aria-label')).toBe('Navigationsmenü öffnen')
    expect(button.attributes('title')).toBe('Navigationsmenü öffnen')

    await wrapper.setProps({ isOpen: true })
    expect(button.attributes('aria-label')).toBe('Navigationsmenü schließen')
    expect(button.attributes('title')).toBe('Navigationsmenü schließen')
    wrapper.unmount()
  })

  it('requests a toggle and renders the open state supplied by the parent', async () => {
    const i18n = createI18n({ legacy: false, locale: 'en', messages: { en, de } })
    const wrapper = mount(HeaderMobileMenuTrigger, {
      props: { menuId: 'test-navigation-menu', isOpen: false },
      global: { plugins: [i18n] },
    })
    const button = wrapper.get('button')

    expect(button.attributes('aria-expanded')).toBe('false')
    expect(button.attributes('aria-controls')).toBe('test-navigation-menu')
    expect(button.find('.lucide-menu').exists()).toBe(true)

    await button.trigger('click')
    expect(wrapper.emitted('toggle')).toHaveLength(1)
    expect(button.attributes('aria-expanded')).toBe('false')

    await wrapper.setProps({ isOpen: true })
    expect(button.attributes('aria-expanded')).toBe('true')
    expect(button.attributes('aria-label')).toBe('Close navigation menu')
    expect(button.find('.lucide-x').exists()).toBe(true)

    await button.trigger('click')
    expect(wrapper.emitted('toggle')).toHaveLength(2)
    expect(button.attributes('aria-expanded')).toBe('true')

    await wrapper.setProps({ isOpen: false })
    expect(button.attributes('aria-expanded')).toBe('false')
    expect(button.attributes('aria-label')).toBe('Open navigation menu')
    wrapper.unmount()
  })
})
