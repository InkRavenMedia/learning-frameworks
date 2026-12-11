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

import KnowledgeView from '../KnowledgeView.vue'

const filename = 'Lumen manual.md'
const passage = 'Lumen calibration requires a blue reference prism.'

describe('Knowledge library', () => {
  let wrapper: VueWrapper
  let workspace: WorkspaceStore

  beforeEach(() => {
    vi.stubGlobal('TextEncoder', TextEncoder)
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(Response.json({ documents: [] })))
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

  async function openLibrary() {
    const pinia = createPinia()
    workspace = useWorkspaceStore(pinia)
    const i18n = createI18n({ legacy: false, locale: 'en', messages: { en, de } })
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [
        { path: '/knowledge', name: 'knowledge', component: KnowledgeView },
        { path: '/chat', name: 'chat', component: ChatView },
      ],
    })
    await router.push('/knowledge')
    wrapper = mount(RouterView, {
      global: {
        plugins: [pinia, i18n, router],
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
    await flushPromises()
    return i18n
  }

  async function chooseFile(name: string, text: string) {
    const input = wrapper.get('input[type="file"]')
    Object.defineProperty(input.element, 'files', {
      configurable: true,
      value: [new File([text], name)],
    })
    await input.trigger('change')
    await flushPromises()
  }

  function button(label: string) {
    const control = wrapper.findAll('button').find((item) => item.text() === label)
    if (!control) throw new Error(`Expected button "${label}"`)
    return control
  }

  function inspector() {
    return wrapper.get(`[role="dialog"][aria-label="${filename}"]`)
  }

  it('previews and indexes a file, searches its scope, and opens the cited excerpt in Chat', async () => {
    await openLibrary()
    const previousChat = workspace.activeConversation!.id
    workspace.setDraft('A draft to keep')
    await chooseFile(filename, passage)

    expect(inspector().get('.knowledge-inspector__chunks').text()).toContain(passage)
    expect(workspace.state.documents.find(({ name }) => name === filename)?.status).toBe('imported')
    workspace.setFailure('ingestion')
    await inspector().get('form').trigger('submit')
    expect(inspector().text()).toContain(en.knowledge.working)
    await vi.runAllTimersAsync()
    expect(inspector().get('[role="alert"]').text()).toBe(en.knowledge.errors.unknown)
    await inspector().get('form').trigger('submit')
    await vi.runAllTimersAsync()
    const ready = workspace.state.documents.find(({ name }) => name === filename)!
    expect(ready.status).toBe('ready')
    await inspector().get('button').trigger('click')

    await button(en.knowledge.library.retrieval).trigger('click')
    await wrapper.get('.knowledge-retrieval input').setValue('Lumen calibration')
    await wrapper.get('.knowledge-retrieval select').setValue(ready.id)
    await wrapper.get('.knowledge-retrieval form').trigger('submit')
    await vi.runAllTimersAsync()
    expect(wrapper.get('.knowledge-retrieval__result').text()).toContain(passage)

    await button(en.knowledge.library.source).trigger('click')
    expect(inspector().get('blockquote').text()).toBe(passage)
    await inspector().get('button').trigger('click')
    await button(en.knowledge.library.activity).trigger('click')
    expect(wrapper.get('[role="dialog"] pre').text()).toContain(ready.id)
    await wrapper.get('[role="dialog"] button').trigger('click')

    await button(en.knowledge.library.ask).trigger('click')
    await flushPromises()
    expect(workspace.activeConversation?.documentIds).toEqual([ready.id])
    expect(workspace.state.conversations.find(({ id }) => id === previousChat)?.draft).toBe(
      'A draft to keep',
    )
    expect(wrapper.get('textarea').element.value).toBe('Lumen calibration')
    await wrapper.get('form').trigger('submit')
    await vi.runAllTimersAsync()
    await wrapper.get('.chat-message__source').trigger('click')
    expect(inspector().get('blockquote').text()).toBe(passage)
  })

  it('localizes a rejected upload and confirms replacement and removal', async () => {
    const i18n = await openLibrary()
    const startingCount = workspace.state.documents.length
    await chooseFile('wrong.pdf', passage)
    expect(workspace.state.documents).toHaveLength(startingCount)
    expect(wrapper.get('[role="alert"]').text()).toContain(en.knowledge.errors.unsupportedFile)

    i18n.global.locale.value = 'de'
    await nextTick()
    expect(wrapper.get('[role="alert"]').text()).toContain(de.knowledge.errors.unsupportedFile)
    await chooseFile(filename, passage)
    await inspector().get('button').trigger('click')
    await chooseFile(filename, 'A new passage.')
    expect(wrapper.get('[role="dialog"]').attributes('aria-label')).toBe(
      de.knowledge.library.replaceTitle,
    )
    await button(de.knowledge.library.replace).trigger('click')
    await flushPromises()
    expect(inspector().text()).toContain('A new passage.')
    expect(workspace.state.documents).toHaveLength(startingCount + 1)

    await button(de.knowledge.library.delete).trigger('click')
    const confirm = wrapper.get(`[role="dialog"][aria-label="${de.knowledge.library.deleteTitle}"]`)
    await confirm.get('button:last-child').trigger('click')
    await flushPromises()
    expect(workspace.state.documents).toHaveLength(startingCount)
    expect(wrapper.get('.knowledge-view__feedback').text()).toBe(de.knowledge.library.removed)
  })

  it('saves pasted text through Symfony and filters the list alongside dropped files', async () => {
    await openLibrary()
    const name = 'Field notes.txt'
    const text = 'Some saved notes.'
    vi.mocked(fetch).mockResolvedValueOnce(
      Response.json(
        {
          document: {
            id: '1',
            name,
            type: 'txt',
            status: 'imported',
            size: text.length,
            createdAt: '2026-11-16T12:00:00Z',
            indexedPassages: 0,
          },
        },
        { status: 201 },
      ),
    )
    await button(en.knowledge.library.paste).trigger('click')
    await wrapper.get('[role="dialog"] input').setValue(name)
    await wrapper.get('[role="dialog"] textarea').setValue(text)
    await wrapper.get('[role="dialog"] form').trigger('submit')
    await flushPromises()
    expect(fetch).toHaveBeenCalledWith('/api/documents', {
      method: 'POST',
      headers: new Headers({ Accept: 'application/json', 'Content-Type': 'application/json' }),
      body: JSON.stringify({ name, text }),
    })
    expect(wrapper.find('[role="dialog"]').exists()).toBe(false)
    const savedRow = wrapper
      .findAll<HTMLButtonElement>('.knowledge-document-list__row button')
      .find((row) => row.text().includes(name))
    expect(savedRow?.element.disabled).toBe(false)

    await wrapper.get('.knowledge-import__dropzone').trigger('drop', {
      dataTransfer: {
        files: [new File([passage], filename), new File(['More notes.'], 'Other.txt')],
      },
    })
    await flushPromises()
    expect(workspace.state.documents.filter(({ sample }) => !sample)).toHaveLength(2)
    await wrapper.get('[role="dialog"] button').trigger('click')
    await wrapper.get('.knowledge-document-list input').setValue('lumen')
    expect(wrapper.findAll('.knowledge-document-list__row')).toHaveLength(1)
    expect(wrapper.get('.knowledge-document-list__row').text()).toContain(filename)
  })

  it('opens saved Markdown read-only and reports when the document is missing', async () => {
    const name = 'Symfony notes.md'
    const text = 'Saved Markdown text.'
    const metadata = {
      id: '1',
      name,
      type: 'md',
      status: 'imported',
      size: text.length,
      createdAt: '2026-11-16T12:00:00Z',
      indexedPassages: 0,
    }
    vi.mocked(fetch).mockResolvedValueOnce(Response.json({ documents: [metadata] }))
    await openLibrary()
    await flushPromises()
    expect(fetch).toHaveBeenCalledWith('/api/documents', {
      headers: new Headers({ Accept: 'application/json' }),
    })

    const rows = wrapper.findAll<HTMLButtonElement>('.knowledge-document-list__row button')
    const serverRow = rows.find((row) => row.text().includes(name))
    expect(serverRow?.element.disabled).toBe(false)
    expect(serverRow?.get('.knowledge-document-list__type').text()).toBe('MD')

    vi.mocked(fetch).mockResolvedValueOnce(Response.json({ document: { metadata, text } }))
    await serverRow?.trigger('click')
    await flushPromises()
    expect(fetch).toHaveBeenCalledWith('/api/documents/1', {
      headers: new Headers({ Accept: 'application/json' }),
      signal: expect.any(AbortSignal),
    })
    const dialog = wrapper.get(`[role="dialog"][aria-label="${name}"]`)
    expect(dialog.get('pre').text()).toBe(text)
    expect(dialog.find('form').exists()).toBe(false)

    await dialog.get('button').trigger('click')
    vi.mocked(fetch).mockResolvedValueOnce(new Response(null, { status: 404 }))
    await serverRow?.trigger('click')
    await flushPromises()
    expect(wrapper.find('[role="dialog"]').exists()).toBe(false)
    expect(wrapper.get('[role="alert"]').text()).toBe(en.knowledge.errors.notFound)
  })
})
