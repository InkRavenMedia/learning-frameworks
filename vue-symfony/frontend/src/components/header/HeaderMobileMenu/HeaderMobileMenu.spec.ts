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

const originalShowModal = Object.getOwnPropertyDescriptor(HTMLDialogElement.prototype, 'showModal')
const originalClose = Object.getOwnPropertyDescriptor(HTMLDialogElement.prototype, 'close')
const originalOverflow = document.body.style.overflow
const originalLanguage = document.documentElement.lang
const mounted: { unmount: () => void }[] = []

beforeEach(() => {
  // JSDOM has dialog elements but does not implement these browser methods.
  Object.defineProperty(HTMLDialogElement.prototype, 'showModal', {
    configurable: true,
    value(this: HTMLDialogElement) {
      this.open = true
    },
  })
  Object.defineProperty(HTMLDialogElement.prototype, 'close', {
    configurable: true,
    value(this: HTMLDialogElement) {
      this.open = false
      this.dispatchEvent(new Event('close'))
    },
  })
  localStorage.clear()
  initializeTheme()
  document.body.style.overflow = 'auto'
})

afterEach(() => {
  mounted.splice(0).forEach((wrapper) => wrapper.unmount())
  if (originalShowModal)
    Object.defineProperty(HTMLDialogElement.prototype, 'showModal', originalShowModal)
  else Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal')
  if (originalClose) Object.defineProperty(HTMLDialogElement.prototype, 'close', originalClose)
  else Reflect.deleteProperty(HTMLDialogElement.prototype, 'close')
  document.body.innerHTML = ''
  document.body.style.overflow = originalOverflow
  document.documentElement.lang = originalLanguage
  localStorage.clear()
  initializeTheme()
})

async function openMenu() {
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
  const trigger = wrapper.get('[aria-label="Open navigation menu"]')
  await trigger.trigger('click')
  const dialog = document.querySelector<HTMLDialogElement>(`#${MOBILE_MENU_ID}`)!
  return { wrapper, modals, router, i18n, dialog, trigger }
}

describe('HeaderMobileMenu', () => {
  it('opens from the header trigger, locks scrolling, and closes on cancellation', async () => {
    const { dialog, modals, trigger } = await openMenu()
    expect(dialog.open).toBe(true)
    expect(trigger.attributes('aria-expanded')).toBe('true')
    expect(dialog.getAttribute('aria-label')).toBe('Navigation menu')
    expect(document.body.style.overflow).toBe('hidden')
    expect(dialog.querySelector('nav')?.className.split(' ')).toContain(
      navigationStyles.header_navigation__vertical,
    )
    const preferences = dialog.querySelector('section[aria-label="Preferences"]')!
    const controls = preferences.querySelectorAll(
      `.${indicatorStyles.header_local_indicator}, [aria-label="Open workspace settings"], [role="combobox"], [role="switch"]`,
    )
    expect(
      Array.from(controls, (control) => control.getAttribute('aria-label') ?? control.textContent),
    ).toEqual(['LOCAL ONLY', 'Open workspace settings', 'Language', 'Dark mode'])

    const cancel = new Event('cancel', { cancelable: true })
    dialog.dispatchEvent(cancel)
    await nextTick()

    expect(cancel.defaultPrevented).toBe(true)
    expect(modals.activeModal).toBeNull()
    expect(dialog.open).toBe(false)
    expect(trigger.attributes('aria-expanded')).toBe('false')
    expect(document.body.style.overflow).toBe('auto')
  })

  it.each(['/chat', '/knowledge'])(
    'closes when selecting %s, including the current page',
    async (path) => {
      const { dialog, modals, router } = await openMenu()
      dialog.querySelector<HTMLAnchorElement>(`nav a[href="${path}"]`)!.click()
      await flushPromises()

      expect(router.currentRoute.value.path).toBe(path)
      expect(modals.activeModal).toBeNull()
      expect(dialog.open).toBe(false)
      expect(document.body.style.overflow).toBe('auto')
    },
  )

  it('keeps the menu open while changing language and theme', async () => {
    const { dialog, modals, i18n } = await openMenu()
    dialog.querySelector<HTMLButtonElement>('[role="combobox"]')!.click()
    await nextTick()
    dialog.querySelector<HTMLElement>('[role="option"][lang="de"]')!.click()
    await nextTick()

    expect(i18n.global.locale.value).toBe('de')
    expect(dialog.getAttribute('aria-label')).toBe('Navigationsmenü')
    expect(dialog.querySelector('nav')?.textContent).toContain('Wissen')

    dialog.querySelector<HTMLButtonElement>('[role="switch"]')!.click()
    await nextTick()
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(modals.activeModal).toBe(MODAL_NAME.mobileMenu)
    expect(dialog.open).toBe(true)
  })

  it('closes the menu before handing over to the workspace modal', async () => {
    const { dialog, modals, wrapper } = await openMenu()
    dialog.querySelector<HTMLButtonElement>('[aria-label="Open workspace settings"]')!.click()
    await flushPromises()

    expect(dialog.open).toBe(false)
    expect(document.body.style.overflow).toBe('auto')
    expect(modals.activeModal).toBe(MODAL_NAME.workspace)
    expect(wrapper.getComponent(WorkspaceModal).props('open')).toBe(true)
  })

  it('closes on resize when CSS has hidden the mobile trigger', async () => {
    const { modals, wrapper } = await openMenu()
    const header = wrapper.get('header')
    header.get<HTMLButtonElement>('[aria-label="Open navigation menu"]').element.style.display = 'none'
    window.dispatchEvent(new Event('resize'))
    await nextTick()

    expect(modals.activeModal).toBeNull()
    expect(document.body.style.overflow).toBe('auto')
    expect(document.activeElement).toBe(header.get('a').element)
  })

  it('restores scrolling when unmounted while open', async () => {
    const { wrapper } = await openMenu()
    wrapper.unmount()
    mounted.splice(mounted.indexOf(wrapper), 1)
    expect(document.body.style.overflow).toBe('auto')
  })
})
