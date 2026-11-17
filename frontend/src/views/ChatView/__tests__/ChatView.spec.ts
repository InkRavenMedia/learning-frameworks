import { TextEncoder } from 'node:util'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { nextTick } from 'vue'
import { createI18n } from 'vue-i18n'
import { createMemoryHistory, createRouter } from 'vue-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { HEADER_TRANSLATION } from '@/features/header/header-config'
import { PAGE_SECTION_TRANSLATION } from '@/features/layout/page-section-config'
import { MAX_CONVERSATION_MESSAGES } from '@/features/workspace/workspace-config'
import type { WorkspaceMessage } from '@/features/workspace/workspace-types'
import de from '@/i18n/messages/de'
import en from '@/i18n/messages/en'
import { MODAL_NAME, useModalStore } from '@/stores/modals'
import { useWorkspaceStore, type WorkspaceStore } from '@/stores/workspace'
import KnowledgeView from '@/views/KnowledgeView/KnowledgeView.vue'

import ChatView from '../ChatView.vue'

describe('ChatView', () => {
  let wrapper: VueWrapper | undefined
  let workspace: WorkspaceStore
  let modals: ReturnType<typeof useModalStore>

  const originalShowModal = Object.getOwnPropertyDescriptor(
    HTMLDialogElement.prototype,
    'showModal',
  )
  const originalClose = Object.getOwnPropertyDescriptor(HTMLDialogElement.prototype, 'close')

  beforeEach(() => {
    vi.stubGlobal('TextEncoder', TextEncoder)
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
    localStorage.clear()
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
      },
    })
  })

  afterEach(() => {
    wrapper?.unmount()
    wrapper = undefined
    if (originalShowModal)
      Object.defineProperty(HTMLDialogElement.prototype, 'showModal', originalShowModal)
    else Reflect.deleteProperty(HTMLDialogElement.prototype, 'showModal')
    if (originalClose) Object.defineProperty(HTMLDialogElement.prototype, 'close', originalClose)
    else Reflect.deleteProperty(HTMLDialogElement.prototype, 'close')
    workspace?.$dispose()
    modals?.$dispose()
    vi.useRealTimers()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  async function mountChat(locale: 'en' | 'de' = 'en') {
    const pinia = createPinia()
    const i18n = createI18n({ legacy: false, locale, fallbackLocale: 'en', messages: { en, de } })
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [
        {
          path: '/chat',
          name: 'chat',
          component: ChatView,
          meta: {
            navigation: { translationKey: HEADER_TRANSLATION.chat, order: 1 },
            sectionLabelKey: PAGE_SECTION_TRANSLATION.conversation,
          },
        },
        { path: '/knowledge', name: 'knowledge', component: KnowledgeView },
      ],
    })
    await router.push('/chat')
    workspace = useWorkspaceStore(pinia)
    modals = useModalStore(pinia)
    const chat = mount(ChatView, {
      attachTo: document.body,
      global: { plugins: [pinia, i18n, router] },
    })
    wrapper = chat
    return { chat, i18n, router }
  }

  function dialog() {
    const element = document.querySelector<HTMLDialogElement>('dialog[open]:last-of-type')
    if (!element) throw new Error('Expected an open dialog')
    return element
  }

  function clickButton(container: ParentNode, label: string) {
    const button = [...container.querySelectorAll('button')].find(
      (element) => element.textContent.trim() === label,
    )
    if (!button) throw new Error(`No button with label "${label}"`)
    button.click()
  }

  it('localizes the page header and default conversation title and uses real knowledge totals', async () => {
    const { chat, i18n } = await mountChat('de')
    expect(chat.get('.chat-conversation-sidebar__item').text()).toBe('Neue Erkundung')
    expect(chat.get('.page-header__breadcrumb').text()).toBe('01 / Das Gespräch')
    expect(chat.get('h1').text()).toBe('Besser fragen.Tiefer gehen.')
    expect(chat.get('.page-header__description').text()).toBe(de.chat.view.welcome.description)

    i18n.global.locale.value = 'en'
    await nextTick()

    expect(chat.get('.chat-conversation-sidebar__item').text()).toBe('New exploration')
    expect(chat.get('.page-header__breadcrumb').text()).toBe('01 / The conversation')
    expect(chat.get('h1').text()).toBe('Ask better.Go deeper.')
    expect(chat.get('.page-header__description').text()).toBe(en.chat.view.welcome.description)
    const stats = chat.findAll('.chat-context-sidebar__stat')
    expect(stats[0]?.text()).toContain(
      String(workspace.state.documents.filter(({ status }) => status === 'ready').length).padStart(
        2,
        '0',
      ),
    )
    expect(stats[1]?.text()).toContain(String(workspace.state.chunks.length).padStart(2, '0'))
  })

  it('fills a suggestion, sends it, and keeps one page heading', async () => {
    const { chat } = await mountChat()
    workspace.setMode('plain')
    await nextTick()
    const heading = chat.get('h1.page-header__title').element
    expect(chat.findAll('h1')).toHaveLength(1)
    expect(chat.findAll('.page-header__breadcrumb')).toHaveLength(1)
    expect(chat.find('h1 br').exists()).toBe(true)
    await chat.get('.chat-suggestions__item').trigger('click')
    expect(chat.get('textarea').element.value).toBe(en.chat.suggestions.plain.rag)

    await chat.get('input[value="documents"]').setValue()
    await chat.get('form').trigger('submit')
    expect(workspace.activeConversation?.messages[0]).toMatchObject({
      content: en.chat.suggestions.plain.rag,
      mode: 'documents',
    })
    expect(chat.get('textarea').element.value).toBe('')
    expect(chat.find('.chat-suggestions').exists()).toBe(false)
    expect(chat.findAll('h1')).toHaveLength(1)
    expect(chat.findAll('.page-header__breadcrumb')).toHaveLength(1)
    const compactHeading = chat.get('h1.page-header__breadcrumb')
    expect(compactHeading.element).toBe(heading)
    expect(compactHeading.text()).toBe('01 / The conversation')
    expect(chat.find('.page-header__description').exists()).toBe(false)
    await vi.runAllTimersAsync()
    expect(chat.find('.chat-message--assistant.chat-message--complete').exists()).toBe(true)
  })

  it('keeps drafts, modes, and sent messages attached to the selected conversation', async () => {
    const { chat } = await mountChat()
    const firstId = workspace.activeConversation!.id
    await chat.get('textarea').setValue('Draft for the first conversation')
    await chat.get('input[value="tools"]').setValue()
    await chat.get('.chat-conversation-sidebar__new').trigger('click')
    const secondId = workspace.activeConversation!.id
    expect(secondId).not.toBe(firstId)
    expect(chat.get('textarea').element.value).toBe('')
    expect(chat.get<HTMLInputElement>('input[value="documents"]').element.checked).toBe(true)

    await chat.get('input[value="plain"]').setValue()
    await chat.get('textarea').setValue('Message for the second conversation')
    await chat.get('form').trigger('submit')
    await chat.findAll('.chat-conversation-sidebar__item')[0]!.trigger('click')
    expect(workspace.activeConversation?.id).toBe(firstId)
    expect(chat.get('textarea').element.value).toBe('Draft for the first conversation')
    expect(chat.get<HTMLInputElement>('input[value="tools"]').element.checked).toBe(true)
    expect(chat.find('.chat-message').exists()).toBe(false)
    expect(chat.get('h1.page-header__title').text()).toBe('Ask better.Go deeper.')

    await vi.runAllTimersAsync()
    await chat.findAll('.chat-conversation-sidebar__item')[1]!.trigger('click')
    expect(workspace.activeConversation?.id).toBe(secondId)
    expect(chat.get('h1.page-header__breadcrumb').text()).toBe('01 / The conversation')
    expect(chat.get('.chat-message--user').text()).toContain('Message for the second conversation')
    expect(chat.find('.chat-message--assistant.chat-message--complete').exists()).toBe(true)
  })

  it('preserves and explains a draft rejected by the message limit', async () => {
    const { chat, i18n } = await mountChat()
    const fixture = structuredClone(workspace.state)
    const conversation = fixture.conversations[0]!
    const message: WorkspaceMessage = {
      id: '',
      role: 'user',
      content: 'Earlier message',
      status: 'complete',
      mode: 'plain',
      sources: [],
      runId: null,
      createdAt: conversation.createdAt,
    }
    const messageCount = MAX_CONVERSATION_MESSAGES - 1
    conversation.messages = Array.from({ length: messageCount }, (_, index) => ({
      ...message,
      id: `message_${index}`,
    }))
    await workspace.restoreWorkspace(fixture)
    await chat.get('textarea').setValue('Keep this draft')
    await chat.get('form').trigger('submit')
    await flushPromises()

    expect(chat.get('.chat-main__send-error').text()).toBe(
      en.chat.view.sendRejection.conversationFull,
    )
    expect(chat.get('textarea').element.value).toBe('Keep this draft')
    expect(workspace.activeConversation?.messages).toHaveLength(messageCount)
    expect(workspace.state.runs).toHaveLength(0)

    i18n.global.locale.value = 'de'
    await nextTick()
    expect(chat.get('.chat-main__send-error').text()).toBe(
      de.chat.view.sendRejection.conversationFull,
    )
  })

  it('uses the same conversations and workspace settings from mobile history', async () => {
    const { chat } = await mountChat()
    const trigger = chat.get('.chat-view__history-trigger')
    const firstId = workspace.activeConversation!.id
    await trigger.trigger('click')
    expect(trigger.attributes('aria-expanded')).toBe('true')
    clickButton(dialog(), 'New exploration')
    await nextTick()
    const secondId = workspace.activeConversation!.id
    expect(secondId).not.toBe(firstId)
    expect(trigger.attributes('aria-expanded')).toBe('false')

    workspace.renameConversation(firstId, 'First conversation')
    await trigger.trigger('click')
    clickButton(dialog(), 'First conversation')
    await nextTick()
    expect(workspace.activeConversation?.id).toBe(firstId)
    expect(document.querySelector('dialog[open]')).toBeNull()

    await trigger.trigger('click')
    clickButton(dialog(), 'Workspace & backups')
    await flushPromises()
    expect(document.querySelector('dialog[open]')).toBeNull()
    expect(modals.activeModal).toBe(MODAL_NAME.workspace)
  })

  it('renames and confirms deletion, keeping one active conversation', async () => {
    const { chat } = await mountChat()
    const id = workspace.activeConversation!.id
    clickButton(chat.element, 'Rename')
    await nextTick()
    const field = dialog().querySelector('input')!
    field.value = '  A new title  '
    field.dispatchEvent(new Event('input'))
    await nextTick()
    clickButton(dialog(), 'Save')
    await nextTick()
    expect(chat.get('.chat-conversation-sidebar__item').text()).toBe('A new title')

    clickButton(chat.element, 'Delete')
    await nextTick()
    clickButton(dialog(), 'Cancel')
    await nextTick()
    expect(workspace.activeConversation?.id).toBe(id)

    clickButton(chat.element, 'Delete')
    await nextTick()
    expect(dialog().textContent).toContain('A new title')
    clickButton(dialog(), 'Delete')
    await nextTick()
    expect(workspace.activeConversation?.id).not.toBe(id)
    expect(workspace.state.conversations).toHaveLength(1)
    expect(chat.get('[aria-current="true"]').text()).toBe('New exploration')
  })

  it('opens the saved source excerpt and navigates to Knowledge', async () => {
    const { chat, router } = await mountChat()
    await chat.get('textarea').setValue('What is RAG?')
    await chat.get('form').trigger('submit')
    await vi.runAllTimersAsync()
    const source = workspace.activeConversation!.messages[1]!.sources[0]!
    await chat.get('.chat-message__source').trigger('click')
    expect(dialog().getAttribute('aria-label')).toBe(source.name)
    expect(dialog().querySelector('blockquote')?.textContent).toBe(source.text)
    clickButton(dialog(), 'Close')
    await nextTick()

    await chat.get('.chat-context-sidebar__link').trigger('click')
    await flushPromises()
    expect(router.currentRoute.value.name).toBe('knowledge')
  })

  it('does not move the transcript on draft edits or while reading older messages', async () => {
    const { chat } = await mountChat()
    workspace.setMode('plain')
    await chat.get('textarea').setValue('First question')
    await chat.get('form').trigger('submit')
    await vi.runAllTimersAsync()
    const transcript = chat.get<HTMLElement>('.chat-main__scroll').element
    expect(transcript.getAttribute('aria-label')).toBe('Conversation messages')
    expect(transcript.tabIndex).toBe(0)
    Object.defineProperties(transcript, {
      clientHeight: { value: 200 },
      scrollHeight: { value: 500 },
    })

    transcript.scrollTop = 290
    await chat.get('textarea').setValue('Follow-up question')
    expect(transcript.scrollTop).toBe(290)

    transcript.scrollTop = 20
    await chat.get('form').trigger('submit')
    await vi.runAllTimersAsync()
    expect(transcript.scrollTop).toBe(20)

    transcript.scrollTop = 290
    await chat.get('textarea').setValue('Another follow-up')
    await chat.get('form').trigger('submit')
    await vi.runAllTimersAsync()
    expect(transcript.scrollTop).toBe(500)
  })
})
