import { computed, type Ref } from 'vue'

import { HEADER_TRANSLATION } from '@/features/header/header-config'
import type { KnowledgeDocumentRow } from '@/features/knowledge/knowledge-document-rows'
import type { WorkspaceChunkPreview, WorkspaceSource } from '@/features/workspace/workspace-types'
import { useTranslations } from '@/i18n/use-translations'

const LIBRARY_TRANSLATION = {
  eyebrow: 'knowledge.eyebrow',
  passages: 'knowledge.passages',
  working: 'knowledge.working',
  ready: 'knowledge.ready',
  empty: 'knowledge.empty',
  status: {
    imported: 'knowledge.status.imported',
    processing: 'knowledge.status.processing',
    ready: 'knowledge.status.ready',
    error: 'knowledge.status.error',
  },
} as const

const UNKNOWN_ERROR_TRANSLATION = 'knowledge.errors.unknown'
const ERROR_TRANSLATION = new Map([
  ['INVALID_NAME', 'knowledge.errors.invalidName'],
  ['UNSUPPORTED_FILE', 'knowledge.errors.unsupportedFile'],
  ['EMPTY_FILE', 'knowledge.errors.emptyFile'],
  ['BINARY_FILE', 'knowledge.errors.binaryFile'],
  ['FILE_TOO_LARGE', 'knowledge.errors.fileTooLarge'],
  ['DUPLICATE', 'knowledge.errors.duplicate'],
  ['WORKSPACE_FULL', 'knowledge.errors.workspaceFull'],
  ['INDEX_FULL', 'knowledge.errors.indexFull'],
  ['READ_FAILED', 'knowledge.errors.readFailed'],
  ['NOT_FOUND', 'knowledge.errors.notFound'],
  ['BUSY', 'knowledge.errors.busy'],
])

export function useKnowledgeLibraryTranslations() {
  const { translate } = useTranslations()

  return computed(() => ({
    eyebrow: translate(LIBRARY_TRANSLATION.eyebrow),
    heading: translate(HEADER_TRANSLATION.knowledge),
    headingFirst: translate('knowledge.library.headingFirst'),
    headingSecond: translate('knowledge.library.headingSecond'),
    description: translate('knowledge.library.description'),
    documents: translate('knowledge.library.documents'),
    retrieval: translate('knowledge.library.retrieval'),
    filter: translate('knowledge.library.filter'),
    filterPlaceholder: translate('knowledge.library.filterPlaceholder'),
    summary: (totals: { documents: number; chunks: number }) =>
      translate('knowledge.library.summary', totals),
    sourceSize: (size: string) => translate('knowledge.library.sourceSize', { size }),
    document: translate('knowledge.library.document'),
    chunks: translate('knowledge.library.chunks'),
    status: translate('knowledge.library.status'),
    noMatches: translate('knowledge.library.noMatches'),
    paste: translate('knowledge.library.paste'),
    upload: translate('knowledge.library.upload'),
    drop: translate('knowledge.library.drop'),
    formats: translate('knowledge.library.formats'),
    formatNote: translate('knowledge.library.formatNote'),
    path: translate('knowledge.library.path'),
    contextFirst: translate('knowledge.library.contextFirst'),
    contextSecond: translate('knowledge.library.contextSecond'),
    steps: [
      {
        id: 'bring',
        title: translate('knowledge.library.bring'),
        note: translate('knowledge.library.bringNote'),
      },
      {
        id: 'split',
        title: translate('knowledge.library.split'),
        note: translate('knowledge.library.splitNote'),
      },
      {
        id: 'find',
        title: translate('knowledge.library.find'),
        note: translate('knowledge.library.findNote'),
      },
    ],
    demoNote: translate('knowledge.library.demoNote'),
    close: translate('knowledge.library.close'),
    cancel: translate('knowledge.library.cancel'),
    pasteTitle: translate('knowledge.library.pasteTitle'),
    name: translate('knowledge.library.name'),
    note: translate('knowledge.library.note'),
    noteName: translate('knowledge.library.noteName'),
    addNote: translate('knowledge.library.addNote'),
    replaceTitle: translate('knowledge.library.replaceTitle'),
    replaceNote: (name: string) => translate('knowledge.library.replaceNote', { name }),
    replace: translate('knowledge.library.replace'),
    imported: translate('knowledge.library.imported'),
    removed: translate('knowledge.library.removed'),
    readText: translate('knowledge.library.readText'),
    copyId: translate('knowledge.library.copyId'),
    copied: translate('knowledge.library.copied'),
    copyFailed: translate('knowledge.library.copyFailed'),
    revision: (size: string, revision: number) =>
      translate('knowledge.library.revision', { size, revision }),
    chunkSize: translate('knowledge.library.chunkSize'),
    overlap: translate('knowledge.library.overlap'),
    invalidChunks: translate('knowledge.library.invalidChunks'),
    chunkPreview: (count: number) => translate('knowledge.library.chunkPreview', { count }),
    indexedChunks: (count: number) => translate('knowledge.library.indexedChunks', { count }),
    chunkRange: ({ order, start, end }: WorkspaceChunkPreview) =>
      translate('knowledge.library.chunkRange', { order, start, end }),
    more: translate('knowledge.library.more'),
    createIndex: translate('knowledge.library.createIndex'),
    rebuildIndex: translate('knowledge.library.rebuildIndex'),
    stop: translate('knowledge.library.stop'),
    stopped: translate('knowledge.library.stopped'),
    delete: translate('knowledge.library.delete'),
    deleteTitle: translate('knowledge.library.deleteTitle'),
    deleteNote: translate('knowledge.library.deleteNote'),
    query: translate('knowledge.library.query'),
    scope: translate('knowledge.library.scope'),
    allReady: translate('knowledge.library.allReady'),
    limit: translate('knowledge.library.limit'),
    search: translate('knowledge.library.search'),
    searching: translate('knowledge.library.searching'),
    retrievalNote: translate('knowledge.library.retrievalNote'),
    retrievalEmpty: translate('knowledge.library.retrievalEmpty'),
    noPassages: translate('knowledge.library.noPassages'),
    matches: (count: number) => translate('knowledge.library.matches', { count }),
    matchedWords: (terms: string[]) =>
      translate('knowledge.library.matchedWords', { words: terms.join(', ') }),
    source: translate('knowledge.library.source'),
    sourceInfo: ({ revision, order, start, end }: WorkspaceSource) =>
      translate('knowledge.library.sourceInfo', { revision, order, start, end }),
    sourceSnapshot: translate('knowledge.library.sourceSnapshot'),
    sourceNewer: translate('knowledge.library.sourceNewer'),
    sourceDeleted: translate('knowledge.library.sourceDeleted'),
    chunkId: translate('knowledge.library.chunkId'),
    documentId: translate('knowledge.library.documentId'),
    openCurrent: translate('knowledge.library.openCurrent'),
    ask: translate('knowledge.library.ask'),
    draftLimit: translate('knowledge.library.draftLimit'),
    activity: translate('knowledge.library.activity'),
    activityTitle: translate('knowledge.library.activityTitle'),
    working: translate(LIBRARY_TRANSLATION.working),
    ready: translate(LIBRARY_TRANSLATION.ready),
    empty: translate(LIBRARY_TRANSLATION.empty),
    statuses: {
      imported: translate(LIBRARY_TRANSLATION.status.imported),
      processing: translate(LIBRARY_TRANSLATION.status.processing),
      ready: translate(LIBRARY_TRANSLATION.status.ready),
      error: translate(LIBRARY_TRANSLATION.status.error),
    },
    unknownError: translate(UNKNOWN_ERROR_TRANSLATION),
    error: (code: string) => translate(ERROR_TRANSLATION.get(code) ?? UNKNOWN_ERROR_TRANSLATION),
  }))
}

export function useKnowledgeDocumentRowTranslations(document: Readonly<Ref<KnowledgeDocumentRow>>) {
  const { translate } = useTranslations()

  return computed(() => ({
    origin: translate(
      document.value.sample ? 'knowledge.library.sample' : 'knowledge.library.local',
    ),
    passages: translate(LIBRARY_TRANSLATION.passages, document.value.indexedPassages),
    status: translate(LIBRARY_TRANSLATION.status[document.value.status]),
  }))
}
