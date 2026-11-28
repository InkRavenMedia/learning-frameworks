import { TextEncoder } from 'node:util'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { nextTick } from 'vue'
import { createI18n } from 'vue-i18n'
import { createMemoryHistory, createRouter, RouterView } from 'vue-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import de from '@/i18n/messages/de'
import en from '@/i18n/messages/en'
import { useWorkspaceStore, type WorkspaceStore } from '@/stores/workspace'
import ChatView from '@/views/ChatView/ChatView.vue'

import ActivityView from '../ActivityView.vue'

describe('Activity', () => {
  let wrapper: VueWrapper
  let workspace: WorkspaceStore

  beforeEach(() => {
    vi.stubGlobal('TextEncoder', TextEncoder)
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
    localStorage.clear()
  })

  afterEach(() => {
    wrapper?.unmount()
    workspace?.$dispose()
    vi.restoreAllMocks()
    vi.useRealTimers()
    vi.unstubAllGlobals()
    localStorage.clear()
  })

  async function openActivity() {
    const pinia = createPinia()
    workspace = useWorkspaceStore(pinia)
    const i18n = createI18n({ legacy: false, locale: 'en', messages: { en, de } })
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [
        { path: '/activity', name: 'activity', component: ActivityView },
        { path: '/chat', name: 'chat', component: ChatView },
        { path: '/knowledge', name: 'knowledge', component: { template: '<section />' } },
      ],
    })
    await router.push('/activity')
    wrapper = mount(RouterView, {
      global: {
        plugins: [pinia, router, i18n],
        stubs: {
          BaseDialog: {
            props: ['title', 'closeLabel'],
            emits: ['close'],
            template:
              '<section role="dialog" :aria-label="title"><button @click="$emit(\'close\')">{{ closeLabel }}</button><slot /></section>',
          },
        },
      },
    })
    return { router, i18n }
  }

  function button(label: string) {
    const control = wrapper.findAll('button').find((item) => item.text() === label)
    if (!control) throw new Error(`Expected button "${label}"`)
    return control
  }

  it('records a real Chat operation, updates its outcome, and opens its run details', async () => {
    const { router, i18n } = await openActivity()
    expect(wrapper.get('h2').text()).toBe(en.activity.emptyTitle)
    expect(button(en.activity.exportActivity).element.disabled).toBe(true)

    await wrapper.get('.activity-view__start').trigger('click')
    await flushPromises()
    expect(router.currentRoute.value.name).toBe('chat')
    await wrapper.get('input[value="plain"]').setValue()
    await wrapper.get('textarea').setValue('What is retrieval?')
    await wrapper.get('form').trigger('submit')

    await router.push('/activity')
    await flushPromises()
    const row = () => wrapper.get('.activity-run-list__row')
    expect(row().text()).toContain(en.activity.status.running)
    await row().trigger('click')

    await vi.runAllTimersAsync()
    const dialog = wrapper.get('[role="dialog"]')
    expect(dialog.text()).toContain(en.activity.status.success)
    expect(dialog.text()).toContain('User message received')
    expect(dialog.text()).toContain('What is retrieval?')
    await dialog.get('button').trigger('click')

    i18n.global.locale.value = 'de'
    await nextTick()
    expect(row().text()).toContain(de.activity.status.success)
    expect(button(de.activity.exportActivity).element.disabled).toBe(false)
  })

  it('filters combined outcomes and waits for explicit confirmation before exporting', async () => {
    await openActivity()
    const retrieval = workspace.searchDocuments({ query: 'RAG', documentIds: null, limit: 1 })
    await vi.runAllTimersAsync()
    await retrieval

    workspace.setFailure('tool')
    const tool = workspace.testTool('list_documents', '{}')
    await vi.runAllTimersAsync()
    expect(await tool).toMatchObject({ error: 'DEMO_FAILURE' })

    const [operation, outcome] = wrapper.findAll('select')
    await operation!.setValue('tool')
    await outcome!.setValue('failed')
    expect(wrapper.findAll('.activity-run-list__row')).toHaveLength(1)
    expect(wrapper.get('.activity-run-list__row').text()).toContain('list_documents')
    await outcome!.setValue('success')
    expect(wrapper.get('h2').text()).toBe(en.activity.noMatches)
    await button(en.activity.clearFilters).trigger('click')
    expect(wrapper.findAll('.activity-run-list__row')).toHaveLength(2)

    const exportActivity = vi.spyOn(workspace, 'exportActivity').mockReturnValue(true)
    await button(en.activity.exportActivity).trigger('click')
    expect(wrapper.get('[role="dialog"]').text()).toContain(en.activity.exportDescription)
    await button(en.activity.cancel).trigger('click')
    expect(exportActivity).not.toHaveBeenCalled()

    await button(en.activity.exportActivity).trigger('click')
    await button(en.activity.exportRecords).trigger('click')
    expect(exportActivity).toHaveBeenCalledOnce()
    expect(wrapper.find('[role="dialog"]').exists()).toBe(false)
  })
})
