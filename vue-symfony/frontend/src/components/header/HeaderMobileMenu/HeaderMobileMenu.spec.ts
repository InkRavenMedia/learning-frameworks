import { flushPromises, mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { nextTick } from 'vue'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { createI18n } from 'vue-i18n'
import { createMemoryHistory, createRouter } from 'vue-router'

import Header from '@/components/header/Header/Header.vue'
import navigationStyles from '@/components/header/HeaderNavigation/HeaderNavigation.module.scss'
import indicatorStyles from '@/components/header/HeaderSettings/components/HeaderLocalIndicator/HeaderLocalIndicator.module.scss'
import ModalHost from '@/components/modals/ModalHost/ModalHost.vue'
import WorkspaceModal from '@/components/modals/WorkspaceModal/WorkspaceModal.vue'
import { HEADER_TRANSLATION, MOBILE_MENU_ID } from '@/features/header/header-config'
import { initializeTheme } from '@/features/theme/use-theme'
import en from '@/i18n/messages/en'
import de from '@/i18n/messages/de'
import { MODAL_NAME, useModalStore } from '@/stores/modals'

const originalLanguage = document.documentElement.lang
const mounted: { unmount: () => void }[] = []

beforeEach(() => {
  localStorage.clear()
  initializeTheme()
})

afterEach(() => {
  mounted.splice(0).forEach((wrapper) => wrapper.unmount())
  document.body.innerHTML = ''
  document.documentElement.lang = originalLanguage
  localStorage.clear()
  initializeTheme()
})

async function mountMenu() {
  const pinia = createPinia()
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      {
        path: '/chat',
        name: 'chat',
        component: { template: '<div />' },
        meta: { navigation: { translationKey: HEADER_TRANSLATION.chat, order: 1 } },
      },
      {
        path: '/knowledge',
        name: 'knowledge',
        component: { template: '<div />' },
        meta: { navigation: { translationKey: HEADER_TRANSLATION.knowledge, order: 2 } },
      },
    ],
  })
  const i18n = createI18n({ legacy: false, locale: 'en', messages: { en, de } })
  await router.push('/chat')
  const wrapper = mount(
    { components: { Header, ModalHost }, template: '<Header /><ModalHost />' },
    {
      attachTo: document.body,
      global: { plugins: [pinia, router, i18n], stubs: { WorkspaceModal: true } },
    },
  )
  mounted.push(wrapper)
  const modals = useModalStore(pinia)
  const trigger = wrapper.get<HTMLButtonElement>('[aria-label="Open navigation menu"]')
  const panel = wrapper.get<HTMLElement>(`#${MOBILE_MENU_ID}`).element
  return { wrapper, modals, router, i18n, panel, trigger }
}

async function openMenu() {
  const menu = await mountMenu()
  await menu.trigger.trigger('click')
  return menu
}

describe('HeaderMobileMenu', () => {
  it('opens below the original header and returns focus to the trigger on Escape', async () => {
    const { panel, modals, trigger } = await mountMenu()
    expect(panel.hidden).toBe(true)
    expect(panel.childElementCount).toBe(0)
    expect(trigger.attributes('aria-controls')).toBe(panel.id)
    panel.scrollTop = 100

    await trigger.trigger('click')
    expect(panel.hidden).toBe(false)
    expect(panel.scrollTop).toBe(0)
    expect(trigger.attributes('aria-expanded')).toBe('true')
    expect(trigger.attributes('aria-label')).toBe('Close navigation menu')
    expect(trigger.attributes('aria-controls')).toBe(panel.id)
    expect(panel.closest('header')?.querySelectorAll('img')).toHaveLength(1)
    expect(panel.getAttribute('aria-label')).toBe('Navigation menu')
    expect(panel.querySelector('nav')?.className.split(' ')).toContain(
      navigationStyles.header_navigation__vertical,
    )
    const preferences = panel.querySelector('section[aria-label="Preferences"]')!
    const controls = preferences.querySelectorAll(
      `.${indicatorStyles.header_local_indicator}, [aria-label="Open workspace settings"], [role="combobox"], [role="switch"]`,
    )
    expect(
      Array.from(controls, (control) => control.getAttribute('aria-label') ?? control.textContent),
    ).toEqual(['LOCAL ONLY', 'Open workspace settings', 'Language', 'Dark mode'])

    await trigger.trigger('click')
    expect(panel.hidden).toBe(true)
    expect(panel.childElementCount).toBe(0)
    expect(modals.activeModal).toBeNull()
    await trigger.trigger('click')
    expect(panel.hidden).toBe(false)

    const escape = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })
    panel.querySelector('a')?.dispatchEvent(escape)
    await nextTick()

    expect(escape.defaultPrevented).toBe(true)
    expect(modals.activeModal).toBeNull()
    expect(panel.hidden).toBe(true)
    expect(panel.childElementCount).toBe(0)
    expect(trigger.attributes('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(trigger.element)
  })

  it.each(['/chat', '/knowledge'])(
    'closes when selecting %s, including the current page',
    async (path) => {
      const { panel, modals, router } = await openMenu()
      panel.querySelector<HTMLAnchorElement>(`nav a[href="${path}"]`)!.click()
      await flushPromises()

      expect(router.currentRoute.value.path).toBe(path)
      expect(modals.activeModal).toBeNull()
      expect(panel.hidden).toBe(true)
    },
  )

  it('keeps the menu open while changing language and theme', async () => {
    const { panel, modals, i18n } = await openMenu()
    panel.querySelector<HTMLButtonElement>('[role="combobox"]')!.click()
    await nextTick()
    panel.querySelector<HTMLElement>('[role="option"][lang="de"]')!.click()
    await nextTick()

    expect(i18n.global.locale.value).toBe('de')
    expect(panel.getAttribute('aria-label')).toBe('Navigationsmenü')
    expect(panel.querySelector('nav')?.textContent).toContain('Wissen')

    panel.querySelector<HTMLButtonElement>('[role="switch"]')!.click()
    await nextTick()
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(modals.activeModal).toBe(MODAL_NAME.mobileMenu)
    expect(panel.hidden).toBe(false)
  })

  it('closes the menu before handing over to the workspace modal', async () => {
    const { panel, modals, wrapper } = await openMenu()
    panel.querySelector<HTMLButtonElement>('[aria-label="Open workspace settings"]')!.click()
    await flushPromises()

    expect(panel.hidden).toBe(true)
    expect(panel.childElementCount).toBe(0)
    expect(modals.activeModal).toBe(MODAL_NAME.workspace)
    expect(wrapper.getComponent(WorkspaceModal).props('open')).toBe(true)
  })

  it('closes on resize when CSS has hidden the mobile trigger', async () => {
    const { modals, wrapper, trigger } = await openMenu()
    const header = wrapper.get('header')
    trigger.element.style.display = 'none'
    window.dispatchEvent(new Event('resize'))
    await nextTick()

    expect(modals.activeModal).toBeNull()
    expect(document.activeElement).toBe(header.get('a').element)
  })

  it('removes the panel and key listener when unmounted while open', async () => {
    const { panel, wrapper } = await openMenu()
    wrapper.unmount()
    mounted.splice(mounted.indexOf(wrapper), 1)
    expect(panel.isConnected).toBe(false)

    const escape = new KeyboardEvent('keydown', { key: 'Escape', cancelable: true })
    window.dispatchEvent(escape)
    expect(escape.defaultPrevented).toBe(false)
  })
})
