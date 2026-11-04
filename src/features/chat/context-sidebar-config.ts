import type { ChatMode } from '@/types/chat'

export const TRANSLATION_KEYS = {
  label: 'chat.contextSidebar.label',
  eyebrow: 'chat.contextSidebar.eyebrow',
  knowledgeHeading: 'chat.contextSidebar.knowledge.heading',
  readyDocuments: 'chat.contextSidebar.knowledge.readyDocuments',
  indexedChunks: 'chat.contextSidebar.knowledge.indexedChunks',
  exploreLibrary: 'chat.contextSidebar.knowledge.exploreLibrary',
  noticeTitle: 'chat.contextSidebar.noticeTitle',
} as const

export const MODE_TRANSLATION_KEYS = {
  plain: {
    heading: 'chat.contextSidebar.modes.plain.heading',
    description: 'chat.contextSidebar.modes.plain.description',
    steps: [
      {
        id: 'question',
        title: 'chat.contextSidebar.modes.plain.steps.question.title',
        description: 'chat.contextSidebar.modes.plain.steps.question.description',
      },
      {
        id: 'response',
        title: 'chat.contextSidebar.modes.plain.steps.response.title',
        description: 'chat.contextSidebar.modes.plain.steps.response.description',
      },
      {
        id: 'inspect',
        title: 'chat.contextSidebar.modes.plain.steps.inspect.title',
        description: 'chat.contextSidebar.modes.plain.steps.inspect.description',
      },
    ],
    notice: 'chat.contextSidebar.modes.plain.notice',
  },
  documents: {
    heading: 'chat.contextSidebar.modes.documents.heading',
    description: 'chat.contextSidebar.modes.documents.description',
    steps: [
      {
        id: 'question',
        title: 'chat.contextSidebar.modes.documents.steps.question.title',
        description: 'chat.contextSidebar.modes.documents.steps.question.description',
      },
      {
        id: 'context',
        title: 'chat.contextSidebar.modes.documents.steps.context.title',
        description: 'chat.contextSidebar.modes.documents.steps.context.description',
      },
      {
        id: 'evidence',
        title: 'chat.contextSidebar.modes.documents.steps.evidence.title',
        description: 'chat.contextSidebar.modes.documents.steps.evidence.description',
      },
    ],
    notice: 'chat.contextSidebar.modes.documents.notice',
  },
  tools: {
    heading: 'chat.contextSidebar.modes.tools.heading',
    description: 'chat.contextSidebar.modes.tools.description',
    steps: [
      {
        id: 'request',
        title: 'chat.contextSidebar.modes.tools.steps.request.title',
        description: 'chat.contextSidebar.modes.tools.steps.request.description',
      },
      {
        id: 'approve',
        title: 'chat.contextSidebar.modes.tools.steps.approve.title',
        description: 'chat.contextSidebar.modes.tools.steps.approve.description',
      },
      {
        id: 'result',
        title: 'chat.contextSidebar.modes.tools.steps.result.title',
        description: 'chat.contextSidebar.modes.tools.steps.result.description',
      },
    ],
    notice: 'chat.contextSidebar.modes.tools.notice',
  },
} as const satisfies Record<ChatMode, object>
