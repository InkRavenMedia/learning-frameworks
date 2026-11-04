import { TextEncoder } from 'node:util'
import { describe, it, expect, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { nextTick } from 'vue'
import WorkspaceModal from '@/components/modals/WorkspaceModal/WorkspaceModal.vue'
import { createI18n } from 'vue-i18n'
import { createMemoryHistory, createRouter } from 'vue-router'

import App from '../App.vue'
import ChatView from '@/views/ChatView/ChatView.vue'
import en from '@/i18n/messages/en'
import { useWorkspaceStore } from '@/stores/workspace'

describe('App', () => {
  it('opens workspace settings and preserves the chat draft across page navigation', async () => {
    vi.stubGlobal('TextEncoder', TextEncoder)
    localStorage.clear()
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
          component: { template: '<div>Knowledge</div>' },
          meta: { navigation: { translationKey: 'header.knowledge', order: 2 } },
        },
      ],
    })
    const i18n = createI18n({ legacy: false, locale: 'en', messages: { en } })
    await router.push('/chat')
    const wrapper = mount(App, {
      global: {
        plugins: [pinia, router, i18n],
        stubs: { WorkspaceModal: true },
      },
    })
    try {
      const modal = wrapper.getComponent(WorkspaceModal)
      expect(modal.props('open')).toBe(false)
      await wrapper.get('[aria-label="Open workspace settings"]').trigger('click')
      expect(modal.props('open')).toBe(true)
      modal.vm.$emit('close')
      await nextTick()
      expect(modal.props('open')).toBe(false)

      await wrapper.get('textarea').setValue('A draft to keep')
      await router.push('/knowledge')
      await flushPromises()
      await router.push('/chat')
      await flushPromises()
      expect(wrapper.get<HTMLTextAreaElement>('textarea').element.value).toBe('A draft to keep')
    } finally {
      wrapper.unmount()
      useWorkspaceStore(pinia).$dispose()
      vi.unstubAllGlobals()
    }
  })
})
