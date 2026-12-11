import { TextEncoder } from 'node:util'
import { describe, it, expect, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { createI18n } from 'vue-i18n'
import { nextTick } from 'vue'
import { createMemoryHistory, createRouter } from 'vue-router'

import { displayName, version } from '@/package.json'
import App from '../App.vue'
import Footer from '@/components/footer/Footer/Footer.vue'
import indicatorStyles from '@/components/header/HeaderSettings/components/HeaderLocalIndicator/HeaderLocalIndicator.module.scss'
import logoStyles from '@/components/header/HeaderLogo/HeaderLogo.module.scss'
import ChatView from '@/views/ChatView/ChatView.vue'
import KnowledgeView from '@/views/KnowledgeView/KnowledgeView.vue'
import de from '@/i18n/messages/de'
import en from '@/i18n/messages/en'
import { MODAL_EVENTS } from '@/stores/modals'
import { useWorkspaceStore } from '@/stores/workspace'
import WorkspaceModal from '@/components/modals/WorkspaceModal/WorkspaceModal.vue'
import { initializeTheme } from '@/features/theme/use-theme'
import { WORKSPACE_STORAGE_STATUS } from '@/features/workspace/workspace-config'

describe('App', () => {
  it('connects the header to the modal host and preserves the chat draft across page navigation', async () => {
    vi.stubGlobal('TextEncoder', TextEncoder)
    const fetchApi = vi.fn((url: string) =>
      Promise.resolve(
        Response.json(url === '/api/app-info' ? { mode: 'live' } : { documents: [] }),
      ),
    )
    vi.stubGlobal('fetch', fetchApi)
    localStorage.clear()
    initializeTheme()
    const pinia = createPinia()
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [
        {
          path: '/chat',
          name: 'chat',
          component: ChatView,
          meta: { navigation: { translationKey: 'header.chat', order: 1 } },
        },
        {
          path: '/knowledge',
          name: 'knowledge',
          component: KnowledgeView,
          meta: { navigation: { translationKey: 'header.knowledge', order: 2 } },
        },
      ],
    })
    const i18n = createI18n({ legacy: false, locale: 'en', messages: { en, de } })
    await router.push('/chat')
    const wrapper = mount(App, {
      attachTo: document.body,
      global: {
        plugins: [pinia, router, i18n],
        stubs: { WorkspaceModal: true },
      },
    })
    try {
      vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
      const logo = wrapper.get(`.${logoStyles.header_logo}`)
      expect(logo.text()).toBe(displayName.replace(' ', '/'))
      expect(logo.attributes('aria-label')).toBe(`${displayName} home`)
      expect(wrapper.get(`.${indicatorStyles.header_local_indicator}`).text()).toBe('LOCAL ONLY')
      expect(wrapper.find('[aria-label="Open workspace settings"]').exists()).toBe(true)
      expect(wrapper.get('[aria-label="Open navigation menu"]').attributes('aria-expanded')).toBe(
        'false',
      )
      const footer = wrapper.get('main.app-content + footer')
      await flushPromises()
      expect(footer.text()).toContain('LIVE WORKSPACE · LOCAL ONLY')
      expect(footer.get('[role="status"]').text()).toBe('Saved locally')
      expect(footer.text()).toContain(`${displayName.toUpperCase()} / V${version}`)
      const themeSwitch = wrapper.get('[role="switch"]')
      expect(themeSwitch.attributes('aria-checked')).toBe('true')
      await themeSwitch.trigger('click')
      expect(document.documentElement.dataset.theme).toBe('light')

      const modal = wrapper.getComponent(WorkspaceModal)
      expect(modal.props('open')).toBe(false)
      await wrapper.get('[aria-label="Open workspace settings"]').trigger('click')
      expect(modal.props('open')).toBe(true)
      modal.vm.$emit(MODAL_EVENTS.close)
      await nextTick()
      expect(modal.props('open')).toBe(false)

      await wrapper.get('textarea').setValue('A draft to keep')
      expect(wrapper.get<HTMLButtonElement>('.chat-composer__send').element.disabled).toBe(false)
      await router.push('/knowledge')
      await flushPromises()
      expect(wrapper.get('main.app-content + footer').element).toBe(footer.element)
      await router.push('/chat')
      await flushPromises()
      expect(wrapper.get<HTMLTextAreaElement>('textarea').element.value).toBe('A draft to keep')
      expect(themeSwitch.attributes('aria-checked')).toBe('false')
      expect(document.documentElement.dataset.theme).toBe('light')

      await wrapper.get('textarea').setValue('Send without navigating')
      await wrapper.get('.chat-composer__send').trigger('click')
      expect(wrapper.get('.chat-message--user .chat-message__content').text()).toBe(
        'Send without navigating',
      )
      expect(wrapper.get<HTMLTextAreaElement>('textarea').element.value).toBe('')
      await vi.runAllTimersAsync()
      expect(wrapper.find('.chat-message--assistant.chat-message--complete').exists()).toBe(true)

      useWorkspaceStore(pinia).storage = {
        status: WORKSPACE_STORAGE_STATUS.Session,
        warning: 'Storage unavailable',
      }
      await nextTick()
      expect(footer.get('[role="status"]').text()).toBe('Session only')

      i18n.global.locale.value = 'de'
      await nextTick()
      expect(logo.attributes('aria-label')).toBe(`${displayName} – Startseite`)
      expect(footer.get('[role="status"]').text()).toBe('Nur für diese Sitzung')
      expect(footer.text()).toContain('LIVE-ARBEITSBEREICH · NUR LOKAL')
      expect(fetchApi.mock.calls.filter(([url]) => url === '/api/app-info')).toHaveLength(1)
    } finally {
      wrapper.unmount()
      useWorkspaceStore(pinia).$dispose()
      vi.useRealTimers()
      vi.unstubAllGlobals()
      localStorage.removeItem('ai-lab.theme')
      initializeTheme()
    }
  })

  it.each([
    {
      cause: 'the response has the wrong content type',
      fetchAppInfo: async () =>
        new Response(JSON.stringify({ mode: 'live' }), {
          headers: { 'Content-Type': 'text/html' },
        }),
    },
    {
      cause: 'the response has an unsupported mode',
      fetchAppInfo: async () => Response.json({ mode: 'unknown' }),
    },
    {
      cause: 'the request fails',
      fetchAppInfo: async () => {
        throw new TypeError('Network unavailable')
      },
    },
  ])('localizes the unavailable footer mode when $cause', async ({ fetchAppInfo }) => {
    vi.stubGlobal('fetch', vi.fn(fetchAppInfo))
    const i18n = createI18n({ legacy: false, locale: 'en', messages: { en, de } })
    const wrapper = mount(Footer, {
      global: {
        plugins: [i18n],
        stubs: { FooterStorageStatus: true },
      },
    })

    try {
      await flushPromises()
      expect(wrapper.text()).toContain('MODE UNAVAILABLE')
      expect(wrapper.text()).not.toContain('DEMO MODE')

      i18n.global.locale.value = 'de'
      await nextTick()
      expect(wrapper.text()).toContain('MODUS NICHT VERFÜGBAR')
      expect(wrapper.text()).not.toContain('DEMO-MODUS')
    } finally {
      wrapper.unmount()
      vi.unstubAllGlobals()
    }
  })
})
