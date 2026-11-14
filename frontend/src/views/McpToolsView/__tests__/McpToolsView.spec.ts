import { TextEncoder } from 'node:util'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { createI18n } from 'vue-i18n'
import { createMemoryHistory, createRouter } from 'vue-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import de from '@/i18n/messages/de'
import en from '@/i18n/messages/en'
import { useWorkspaceStore, type WorkspaceStore } from '@/stores/workspace'
import ChatView from '@/views/ChatView/ChatView.vue'

import McpToolsView from '../McpToolsView.vue'

describe('MCP Tools', () => {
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
    vi.useRealTimers()
    vi.unstubAllGlobals()
    localStorage.clear()
  })

  async function openTools(locale: 'en' | 'de' = 'en') {
    const pinia = createPinia()
    workspace = useWorkspaceStore(pinia)
    const i18n = createI18n({ legacy: false, locale, messages: { en, de } })
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [
        { path: '/mcp', name: 'mcp', component: McpToolsView },
        { path: '/chat', name: 'chat', component: ChatView },
      ],
    })
    await router.push('/mcp')
    wrapper = mount(McpToolsView, { global: { plugins: [pinia, i18n, router] } })
  }

  it('shares connection and permissions and records a test against the local library', async () => {
    await openTools()
    const imported = await workspace.importKnowledgeDocument(
      new File(['Tool library fixture.'], 'fixture.txt'),
    )
    expect(imported).toMatchObject({ name: 'fixture.txt' })

    await wrapper.get('input[value="list_documents"]').setValue()
    expect(wrapper.get('details pre').text()).toContain('"status"')

    const connection = wrapper.get('.mcp-server-controls button')
    const run = wrapper.get<HTMLButtonElement>('button[type="submit"]')
    await connection.trigger('click')
    expect(workspace.state.settings.serverConnected).toBe(false)
    expect(run.element.disabled).toBe(true)

    await connection.trigger('click')
    const toolEnabled = wrapper.get<HTMLInputElement>('input[type="checkbox"]')
    await toolEnabled.setValue(false)
    expect(workspace.state.settings.toolEnabled.list_documents).toBe(false)
    expect(wrapper.get('input[value="list_documents"] + span').text()).toContain(en.mcp.disabled)
    expect(run.element.disabled).toBe(true)

    await toolEnabled.setValue(true)
    expect(run.element.disabled).toBe(false)
    await wrapper.get('form').trigger('submit')
    expect(wrapper.get('.mcp-tool-inspector__feedback').text()).toBe(en.mcp.running)
    await vi.runAllTimersAsync()

    expect(wrapper.get('.mcp-tool-inspector__result pre').text()).toContain('fixture.txt')
    expect(workspace.state.runs[0]).toMatchObject({
      type: 'tool',
      title: 'list_documents',
      status: 'success',
      output: {
        documents: expect.arrayContaining([expect.objectContaining({ name: 'fixture.txt' })]),
      },
    })
  })

  it('localizes malformed and invalid arguments and allows a pending test to be stopped', async () => {
    await openTools('de')
    const argumentsInput = wrapper.get('textarea')
    const example = argumentsInput.element.value
    await argumentsInput.setValue('{')
    await wrapper.get('form').trigger('submit')
    await flushPromises()
    expect(wrapper.get('[role="alert"]').text()).toBe(de.mcp.errors.json)
    expect(workspace.state.runs).toHaveLength(0)

    await argumentsInput.setValue('{"query": 4}')
    await wrapper.get('form').trigger('submit')
    await flushPromises()
    expect(wrapper.get('[role="alert"]').text()).toBe(de.mcp.errors.arguments)
    expect(workspace.state.runs[0]?.status).toBe('failed')

    await wrapper.get('form button[type="button"]').trigger('click')
    expect(argumentsInput.element.value).toBe(example)
    await wrapper.get('form').trigger('submit')
    const stop = wrapper.get('form button:last-child')
    expect(stop.text()).toBe(de.mcp.stop)
    const stopClick = new MouseEvent('click', { bubbles: true, cancelable: true })
    stop.element.dispatchEvent(stopClick)
    expect(stopClick.defaultPrevented).toBe(true)
    await vi.runAllTimersAsync()

    expect(wrapper.get('.mcp-tool-inspector__feedback').text()).toBe(de.mcp.cancelled)
    expect(wrapper.find('.mcp-tool-inspector__result').exists()).toBe(false)
    expect(workspace.state.runs[0]?.status).toBe('cancelled')
  })
})
