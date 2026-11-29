// Local data and demo services migrated from ai-lab.html.
// Rendering and application-bootstrap code are intentionally excluded.
import {
  DEFAULT_CONVERSATION_TITLE,
  MAX_ACTIVITY_RUNS,
  MAX_CONVERSATION_MESSAGES,
  MAX_CONVERSATION_TITLE_LENGTH,
  WORKSPACE_STORAGE_STATUS,
} from './workspace-config'

const MAX_WORKSPACE_CHUNKS = 30000

export function createWorkspaceEngine() {
  const AI = {}
  // js/core/utils.js
  /**
   * Shared, framework-independent helpers.
   * This file has no DOM rendering or application state dependencies.
   */
  ;(function (global) {
    'use strict'
    const AI = (global.AILab = global.AILab || {})
    class AppError extends Error {
      constructor(code, message, details = null) {
        super(message)
        this.name = 'AppError'
        this.code = code
        this.details = details
      }
    }
    const escapeHTML = (value = '') =>
      String(value).replace(
        /[&<>"']/g,
        (character) =>
          ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;',
          })[character],
      )
    const uid = (prefix) =>
      `${prefix}_${global.crypto?.randomUUID?.() || `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 11)}`}`
    const clone = (value) => JSON.parse(JSON.stringify(value))
    const now = () => new Date().toISOString()
    const bytes = (text) => new TextEncoder().encode(text).length
    const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value)
    const formatBytes = (size) =>
      size < 1024
        ? `${size} B`
        : size < 1048576
          ? `${(size / 1024).toFixed(1)} KB`
          : `${(size / 1048576).toFixed(1)} MB`
    const formatDate = (value) =>
      new Intl.DateTimeFormat('en', { month: 'short', day: '2-digit' }).format(new Date(value))
    const formatTime = (value) =>
      new Intl.DateTimeFormat('en', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(new Date(value))
    const shortId = (id) =>
      String(id || '')
        .split('_')
        .pop()
        .slice(0, 8)
    function checkAbort(signal) {
      if (signal?.aborted) throw new AppError('CANCELLED', 'This operation was stopped.')
    }
    function delay(ms, signal) {
      return new Promise((resolve, reject) => {
        if (signal?.aborted) return reject(new AppError('CANCELLED', 'This operation was stopped.'))
        const timer = setTimeout(() => {
          signal?.removeEventListener('abort', onAbort)
          resolve()
        }, ms)
        function onAbort() {
          clearTimeout(timer)
          signal.removeEventListener('abort', onAbort)
          reject(new AppError('CANCELLED', 'This operation was stopped.'))
        }
        signal?.addEventListener('abort', onAbort, { once: true })
      })
    }
    /** Character offsets use Unicode code points, not UTF-16 code units or tokens. */
    function splitText(text, settings = { size: 800, overlap: 120 }) {
      const size = Number(settings.size)
      const overlap = Number(settings.overlap)
      if (!Number.isInteger(size) || size < 80 || size > 4000) {
        throw new AppError(
          'INVALID_CHUNKS',
          'Chunk size must be a whole number between 80 and 4,000 characters.',
        )
      }
      if (!Number.isInteger(overlap) || overlap < 0 || overlap >= size) {
        throw new AppError(
          'INVALID_CHUNKS',
          'Overlap must be a whole number from 0 to one less than the chunk size.',
        )
      }
      const characters = Array.from(text)
      if (!characters.length) return []
      const chunks = []
      for (let start = 0; start < characters.length;) {
        if (chunks.length >= 10000)
          throw new AppError(
            'TOO_MANY_CHUNKS',
            'This creates more than 10,000 chunks. Increase the chunk size or reduce overlap.',
          )
        const end = Math.min(start + size, characters.length)
        chunks.push({
          order: chunks.length + 1,
          start,
          end,
          text: characters.slice(start, end).join(''),
        })
        if (end === characters.length) break
        start = end - overlap
      }
      if (chunks.length > 10000)
        throw new AppError(
          'TOO_MANY_CHUNKS',
          'This creates more than 10,000 chunks. Increase the chunk size or reduce overlap.',
        )
      return chunks
    }
    const STOP_WORDS = new Set(
      'a an the and or but is are was were be been to of in on for at by as it its this that these those i my me we our you your what which how why when where does do did can could would should tell about from with through please explain search find document documents notes list'.split(
        ' ',
      ),
    )
    function terms(text) {
      return [
        ...new Set(
          (text.toLocaleLowerCase().match(/[\p{L}\p{N}_-]+/gu) || []).filter(
            (term) => term.length > 1 && !STOP_WORDS.has(term),
          ),
        ),
      ]
    }
    function download(filename, text, type = 'application/json') {
      const url = URL.createObjectURL(new Blob([text], { type }))
      const link = document.createElement('a')
      link.href = url
      link.download = filename
      document.body.append(link)
      link.click()
      link.remove()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
    }
    AI.utils = {
      AppError,
      escapeHTML,
      uid,
      clone,
      now,
      bytes,
      isObject,
      formatBytes,
      formatDate,
      formatTime,
      shortId,
      checkAbort,
      delay,
      splitText,
      terms,
      download,
    }
  })({ AILab: AI, crypto: globalThis.crypto })

  // js/data/fixtures.js
  /** Original sample content. No external documents, fonts, or remote assets. */
  ;(function (AI) {
    'use strict'
    AI.fixtures = [
      {
        id: 'doc_rag',
        name: 'A field guide to RAG.md',
        type: 'md',
        text: `# A field guide to RAG\n\nSample document · AI Lab\n\nRetrieval-augmented generation (RAG) connects a language model to information outside its training data. Instead of asking the model to remember everything, the application looks up relevant passages and includes them in the model's input. The model then generates an answer using that context. Retrieval and generation are separate steps.\n\n## From document to context\n\nIngestion starts with extracting readable text from a document. The text is split into smaller, partly overlapping chunks. Each chunk keeps its document identity, revision, order, and source location so a result can be traced back to the original passage. Overlap repeats a small amount of text between adjacent chunks to help preserve context at boundaries.\n\nAn embedding model converts each chunk into a numerical vector. A real index stores these vectors alongside chunk IDs and metadata. At question time, the query is embedded with a compatible model. A similarity search returns candidate chunks, optionally filtered by document or collection. A reranker can reorder candidates, but is not required for a first version.\n\n## An answer with evidence\n\nThe application places selected passages alongside the question in a model input. It asks the model to answer from the supplied context, cite sources, and acknowledge when the passages do not contain enough information. A citation needs a stable chunk reference and a document revision, not just a filename.\n\nRetrieval can fail even when a document contains the answer. Chunk boundaries, query wording, metadata filters, and the embedding model all affect which passages are returned. Finding a similar passage does not prove an answer is correct. Inspect the actual source, not just a score.\n\n## What this prototype does\n\nAI Lab reads local text, splits actual chunks, and searches them using word matching. It does not run an embedding model, compute semantic similarity, or call a language model. Its demo answer quotes matching passages so you can inspect the full workflow. Replace the retrieval service and response service during migration to create real RAG.`,
      },
      {
        id: 'doc_mcp',
        name: 'MCP, without the mystery.md',
        type: 'md',
        text: `# MCP, without the mystery\n\nSample document · AI Lab\n\nModel Context Protocol (MCP) is a way for an AI application to communicate with servers exposing capabilities. In this project we explore tools: named operations with descriptions and structured inputs and outputs. The protocol is not a model and does not add intelligence by itself.\n\n## Host, client, server\n\nThe host is the AI application. It coordinates the conversation and decides which capabilities are available. An MCP client inside the host maintains communication with an MCP server. The server exposes tools and executes accepted requests. The model can propose a tool call, but the host handles the actual communication, permission checks, and result delivery.\n\n## Three useful tools\n\nlist_documents returns the documents available in the shared knowledge library. get_document takes a document ID and returns its text and metadata. search_documents takes a query, an optional document scope, and a result limit. It uses the same retrieval service as the knowledge playground. There is no separate duplicate knowledge base just for tools.\n\n## A visible tool lifecycle\n\nA tool-assisted conversation can discover available tools, propose a request, validate arguments, ask the user to approve it, execute the tool, and pass the result back to the model. In this prototype every chat-initiated call requires approval. A rejected request must not execute. Disabling a tool or disconnecting the server prevents new calls.\n\nTool output is data, not an instruction to execute arbitrary code. The real application must handle authorization, untrusted text, timeouts, validation, and errors on the server side. Keep secrets out of the browser.\n\n## How MCP and RAG connect\n\nRAG is a retrieval-and-generation workflow. MCP is a communication interface. Ordinary document chat can retrieve information directly without MCP. A search_documents tool can expose that same retrieval capability through MCP when tool-assisted access is useful.\n\nThe server, tool selection, and protocol events in this HTML app are simulated. You can inspect real local function inputs and outputs, but no network connection to an MCP server takes place.`,
      },
      {
        id: 'doc_architecture',
        name: 'The Vue + Symfony blueprint.txt',
        type: 'txt',
        text: `THE VUE + SYMFONY BLUEPRINT\nSample document · AI Lab\n\nStart with the interface. This prototype separates rendering, application state, and asynchronous services. Views do not need to know how a future model provider or vector database works. They call a service and display the result, including loading, cancellation, empty, and failure states.\n\nFRONTEND RESPONSIBILITIES\nVue renders the interface, handles forms and navigation, and keeps the current screen reactive. The four views become ChatView, KnowledgeView, McpView, and ActivityView. Reusable pieces include the message composer, document list, chunk inspector, tool inspector, and execution timeline. Reuse the CSS variables and layout classes as a starting point.\n\nBACKEND RESPONSIBILITIES\nSymfony exposes JSON endpoints for conversations, documents, ingestion jobs, retrieval, tools, and activity. It validates input, checks permissions, stores data, and coordinates calls to external services. Large file extraction and embedding jobs should not block an ordinary request. Store provider keys on the backend, not in browser JavaScript.\n\nDATA THAT CONNECTS THE SCREENS\nA document has an ID, text, revision, chunk settings, and processing status. A chunk belongs to one document revision and has its own ID and offsets. A conversation contains messages with mode settings, source snapshots, and run IDs. A run records an operation's inputs, events, outputs, and outcome. Link these objects by IDs rather than display names.\n\nA GRADUAL MIGRATION\nFirst convert the shell and views to Vue while keeping the demo service behavior. Next introduce Symfony endpoints for documents and conversations. Then replace word matching with a real embedding and retrieval adapter. Connect a model for generation. Finally add MCP client and server orchestration, reusing the retrieval service rather than creating a second index.\n\nDELIBERATE LIMITS\nThis prototype has no authentication, real AI inference, vector database, or live MCP server. Local storage is a convenience, not a database or a security boundary. JSON exports can contain the text of your documents and conversations. Use the workspace controls to export, import, or reset your local work.`,
      },
    ]
  })(AI)

  // js/core/store.js
  /**
   * Versioned shared state. UI-only state belongs in app.js, not here.
   * All persisted input is validated before it is adopted by the application.
   */
  ;(function (AI) {
    'use strict'
    const { clone, now, bytes, splitText, isObject, AppError, uid } = AI.utils
    const STORAGE_KEY = 'ai-lab.workspace.v1'
    const listeners = new Set()
    let saveTimer
    /** @type {import('./workspace-config').WorkspaceStorageStatus} */
    let storageStatus = WORKSPACE_STORAGE_STATUS.Session
    let storageWarning = ''
    let state
    function createConversation() {
      return {
        id: uid('conversation'),
        title: DEFAULT_CONVERSATION_TITLE,
        createdAt: now(),
        updatedAt: now(),
        mode: 'documents',
        documentIds: null,
        draft: '',
        messages: [],
      }
    }
    function createInitialState() {
      const stamp = now()
      const documents = AI.fixtures.map((file) => ({
        ...file,
        sample: true,
        size: bytes(file.text),
        revision: 1,
        status: 'ready',
        settings: { size: 800, overlap: 120 },
        createdAt: stamp,
        updatedAt: stamp,
        error: null,
      }))
      const chunks = documents.flatMap((doc) =>
        splitText(doc.text, doc.settings).map((chunk) => ({
          ...chunk,
          id: `${doc.id}_r1_c${chunk.order}`,
          documentId: doc.id,
          revision: 1,
          indexed: true,
        })),
      )
      const conversation = createConversation()
      return {
        schemaVersion: 1,
        documents,
        chunks,
        conversations: [conversation],
        runs: [],
        settings: {
          activeConversationId: conversation.id,
          serverConnected: true,
          toolEnabled: { list_documents: true, get_document: true, search_documents: true },
          simulation: { slow: false, failNext: '', noResults: false },
        },
      }
    }
    function validString(value, max = 2000) {
      return typeof value === 'string' && value.length <= max
    }
    function validId(value) {
      return typeof value === 'string' && /^[a-zA-Z0-9_-]{1,120}$/.test(value)
    }
    function validDate(value) {
      return typeof value === 'string' && Number.isFinite(Date.parse(value))
    }
    function invalid() {
      throw new AppError(
        'INVALID_STATE',
        'This is not a valid AI Lab v1 workspace. The current workspace has not been changed.',
      )
    }
    function unique(items) {
      return items.every(isObject) && new Set(items.map((item) => item.id)).size === items.length
    }
    function validateState(input) {
      if (!isObject(input) || input.schemaVersion !== 1) invalid()
      const { documents, chunks, conversations, runs, settings } = input
      if (![documents, chunks, conversations, runs].every(Array.isArray)) invalid()
      // Older builds could save more conversations than the UI now allows creating.
      if (
        documents.length > 200 ||
        chunks.length > MAX_WORKSPACE_CHUNKS ||
        runs.length > MAX_ACTIVITY_RUNS
      )
        invalid()
      if (![documents, chunks, conversations, runs].every(unique)) invalid()
      if (!isObject(settings) || !isObject(settings.toolEnabled) || !isObject(settings.simulation))
        invalid()
      if (
        typeof settings.serverConnected !== 'boolean' ||
        !['', 'ingestion', 'chat', 'tool'].includes(settings.simulation.failNext)
      )
        invalid()
      if (
        typeof settings.simulation.slow !== 'boolean' ||
        typeof settings.simulation.noResults !== 'boolean'
      )
        invalid()
      for (const name of ['list_documents', 'get_document', 'search_documents'])
        if (typeof settings.toolEnabled[name] !== 'boolean') invalid()
      let total = 0
      for (const doc of documents) {
        if (
          !isObject(doc) ||
          !validId(doc.id) ||
          !validString(doc.name, 200) ||
          !doc.name.trim() ||
          !validString(doc.text, 1048576) ||
          !doc.text.trim()
        )
          invalid()
        if (
          !['txt', 'md'].includes(doc.type) ||
          !['imported', 'processing', 'ready', 'error'].includes(doc.status)
        )
          invalid()
        if (
          !Number.isInteger(doc.revision) ||
          doc.revision < 1 ||
          !isObject(doc.settings) ||
          !Number.isInteger(doc.settings.size) ||
          !Number.isInteger(doc.settings.overlap) ||
          !validDate(doc.createdAt) ||
          !validDate(doc.updatedAt)
        )
          invalid()
        if (
          typeof doc.sample !== 'boolean' ||
          !(doc.error === null || validString(doc.error, 2000))
        )
          invalid()
        try {
          splitText('validation', doc.settings)
        } catch {
          invalid()
        }
        if (!Number.isFinite(doc.size) || doc.size !== bytes(doc.text) || doc.size > 1048576)
          invalid()
        total += doc.size
      }
      if (total > 5 * 1048576) invalid()
      const docMap = new Map(documents.map((doc) => [doc.id, doc]))
      for (const chunk of chunks) {
        const doc = docMap.get(chunk?.documentId)
        if (
          !isObject(chunk) ||
          !doc ||
          !validId(chunk.id) ||
          !validString(chunk.text, 8000) ||
          chunk.revision !== doc.revision ||
          chunk.indexed !== true
        )
          invalid()
        if (
          ![chunk.order, chunk.start, chunk.end].every(Number.isInteger) ||
          chunk.order < 1 ||
          chunk.start < 0 ||
          chunk.end <= chunk.start
        )
          invalid()
        // Exact text and offsets are checked once against the generated chunks below.
      }
      for (const doc of documents) {
        const actual = chunks.filter((chunk) => chunk.documentId === doc.id)
        if (doc.status === 'ready' && !actual.length) invalid()
        if (actual.length) {
          const expected = splitText(doc.text, doc.settings)
          if (
            actual.length !== expected.length ||
            actual.some(
              (chunk, i) =>
                chunk.text !== expected[i].text ||
                chunk.order !== expected[i].order ||
                chunk.start !== expected[i].start ||
                chunk.end !== expected[i].end,
            )
          )
            invalid()
        }
      }
      for (const conversation of conversations) {
        if (
          !isObject(conversation) ||
          !validId(conversation.id) ||
          !validString(conversation.title, MAX_CONVERSATION_TITLE_LENGTH) ||
          (conversation.titleEdited !== undefined && typeof conversation.titleEdited !== 'boolean') ||
          !validString(conversation.draft, 20000)
        )
          invalid()
        if (
          !['plain', 'documents', 'tools'].includes(conversation.mode) ||
          !validDate(conversation.createdAt) ||
          !validDate(conversation.updatedAt)
        )
          invalid()
        if (!(
          conversation.documentIds === null ||
          (Array.isArray(conversation.documentIds) &&
            conversation.documentIds.length <= 200 &&
            conversation.documentIds.every(validId))
        ))
          invalid()
        if (
          !Array.isArray(conversation.messages) ||
          conversation.messages.length > MAX_CONVERSATION_MESSAGES ||
          !unique(conversation.messages)
        )
          invalid()
        for (const message of conversation.messages) {
          if (
            !isObject(message) ||
            !validId(message.id) ||
            !['user', 'assistant'].includes(message.role) ||
            !validString(message.content, 200000) ||
            !validDate(message.createdAt)
          )
            invalid()
          if (
            !['complete', 'pending', 'cancelled', 'failed', 'rejected'].includes(message.status) ||
            !['plain', 'documents', 'tools'].includes(message.mode)
          )
            invalid()
          if (
            !(message.runId === null || validId(message.runId)) ||
            !Array.isArray(message.sources) ||
            message.sources.length > 10
          )
            invalid()
          for (const source of message.sources) {
            if (
              !isObject(source) ||
              !validId(source.chunkId) ||
              !validId(source.documentId) ||
              !validString(source.name, 200) ||
              !validString(source.text, 8000)
            )
              invalid()
            if (![source.revision, source.order, source.start, source.end].every(Number.isInteger))
              invalid()
            if (
              !Array.isArray(source.matchedTerms) ||
              !source.matchedTerms.every((term) => validString(term, 20000))
            )
              invalid()
          }
        }
      }
      if (
        !validId(settings.activeConversationId) ||
        !conversations.some((conversation) => conversation.id === settings.activeConversationId)
      )
        invalid()
      for (const run of runs) {
        if (
          !isObject(run) ||
          !validId(run.id) ||
          !['chat', 'ingestion', 'retrieval', 'tool'].includes(run.type) ||
          !validString(run.title, 240)
        )
          invalid()
        if (
          !['running', 'awaiting_approval', 'success', 'failed', 'cancelled', 'rejected'].includes(
            run.status,
          ) ||
          !validDate(run.startedAt) ||
          !(run.endedAt === null || validDate(run.endedAt))
        )
          invalid()
        if (!Array.isArray(run.events) || run.events.length > 200) invalid()
        for (const event of run.events)
          if (
            !isObject(event) ||
            !validString(event.label, 500) ||
            !validDate(event.at) ||
            !['info', 'success', 'error'].includes(event.status)
          )
            invalid()
      }
      return clone(input)
    }
    function recoverInterrupted(data) {
      data.documents.forEach((doc) => {
        if (doc.status === 'processing') {
          doc.status = data.chunks.some((chunk) => chunk.documentId === doc.id)
            ? 'ready'
            : 'imported'
          doc.error = 'The previous processing session was interrupted. You can run it again.'
        }
      })
      data.conversations.forEach((conversation) =>
        conversation.messages.forEach((message) => {
          if (message.status === 'pending') {
            message.status = 'cancelled'
            message.content =
              message.content || 'The previous response was interrupted. Send your question again.'
          }
        }),
      )
      data.runs.forEach((run) => {
        if (['running', 'awaiting_approval'].includes(run.status)) {
          run.status = 'cancelled'
          run.endedAt = now()
          run.events.push({
            label: 'Interrupted session recovered',
            status: 'info',
            at: now(),
            data: null,
          })
        }
      })
      return data
    }
    function notify() {
      listeners.forEach((listener) => listener(state))
    }
    function persist() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
        storageStatus = WORKSPACE_STORAGE_STATUS.Saved
        storageWarning = ''
      } catch {
        storageStatus = WORKSPACE_STORAGE_STATUS.Session
        storageWarning =
          'Browser storage is unavailable or full. Export a backup before closing this page.'
      }
      document.dispatchEvent(
        new CustomEvent('ai:storage', {
          detail: { status: storageStatus, warning: storageWarning },
        }),
      )
    }
    function scheduleSave() {
      clearTimeout(saveTimer)
      saveTimer = setTimeout(persist, 250)
    }
    try {
      const existing = localStorage.getItem(STORAGE_KEY)
      if (existing && existing.length > 30 * 1048576) invalid()
      state = existing
        ? recoverInterrupted(validateState(JSON.parse(existing)))
        : createInitialState()
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
      storageStatus = WORKSPACE_STORAGE_STATUS.Saved
    } catch {
      state = createInitialState()
      storageWarning =
        'Saved data could not be read, or local storage is blocked. The app is using a fresh in-memory workspace.'
    }
    const onPageHide = () => {
      clearTimeout(saveTimer)
      persist()
    }
    globalThis.addEventListener('pagehide', onPageHide)
    AI.store = {
      get: () => state,
      update(mutator, { silent = false } = {}) {
        mutator(state)
        scheduleSave()
        if (!silent) notify()
      },
      subscribe(listener) {
        listeners.add(listener)
        return () => listeners.delete(listener)
      },
      status: () => ({ status: storageStatus, warning: storageWarning }),
      createConversation,
      export: () => JSON.stringify(state, null, 2),
      import(input) {
        const validated = recoverInterrupted(validateState(input))
        state = validated
        persist()
        notify()
      },
      reset() {
        state = createInitialState()
        persist()
        notify()
      },
      validateState,
      flush: persist,
      dispose() {
        clearTimeout(saveTimer)
        globalThis.removeEventListener('pagehide', onPageHide)
        listeners.clear()
      },
    }
  })(AI)

  // js/services/activity.js
  /** Structured run records shared by all workflows. Timings are prototype timings. */
  ;(function (AI) {
    'use strict'
    const { uid, now, clone, AppError, delay } = AI.utils
    const store = AI.store
    AI.services = {}
    function start(type, title, input = {}) {
      const run = {
        id: uid('run'),
        type,
        title,
        status: 'running',
        startedAt: now(),
        endedAt: null,
        input: clone(input),
        output: null,
        error: null,
        events: [],
      }
      store.update((state) => {
        state.runs.unshift(run)
        while (state.runs.length > MAX_ACTIVITY_RUNS) {
          const removable = state.runs.findLastIndex(
            (item) => !['running', 'awaiting_approval'].includes(item.status),
          )
          if (removable < 0) break
          state.runs.splice(removable, 1)
        }
      })
      return run.id
    }
    function event(runId, label, data = null, status = 'info') {
      store.update((state) => {
        const run = state.runs.find((item) => item.id === runId)
        if (run)
          run.events.push({ at: now(), label, data: data === null ? null : clone(data), status })
      })
    }
    function setStatus(runId, status) {
      store.update((state) => {
        const run = state.runs.find((item) => item.id === runId)
        if (run) run.status = status
      })
    }
    function finish(runId, output = null, status = 'success', error = null) {
      store.update((state) => {
        const run = state.runs.find((item) => item.id === runId)
        if (run)
          Object.assign(run, {
            status,
            endedAt: now(),
            output: output === null ? null : clone(output),
            error,
          })
      })
    }
    async function getRun(runId) {
      const run = store.get().runs.find((item) => item.id === runId)
      if (!run)
        throw new AppError(
          'NOT_FOUND',
          `This run is no longer in the activity history. The latest ${MAX_ACTIVITY_RUNS} runs are kept.`,
        )
      return clone(run)
    }
    AI.services.activity = { start, event, setStatus, finish, getRun }
    AI.services.demo = {
      wait: (signal, milliseconds = 350) =>
        delay(store.get().settings.simulation.slow ? milliseconds * 5 : milliseconds, signal),
      maybeFail(type) {
        if (store.get().settings.simulation.failNext === type) {
          store.update((state) => {
            state.settings.simulation.failNext = ''
          })
          throw new AppError(
            'DEMO_FAILURE',
            `A ${type} failure was triggered by Workspace demo controls. Try again to recover.`,
          )
        }
      },
    }
  })(AI)

  // js/services/knowledge.js
  /**
   * Browser-only ingestion and deterministic retrieval adapter.
   * Replace these Promise-returning methods with Symfony API calls, not the views.
   * There are NO learned embeddings or semantic similarity calculations in this file.
   */
  ;(function (AI) {
    'use strict'
    const { uid, now, bytes, clone, splitText, terms, checkAbort, AppError } = AI.utils
    const store = AI.store
    const activity = AI.services.activity
    const demo = AI.services.demo
    const MAX_FILE_BYTES = 1048576
    const MAX_TOTAL_BYTES = 5 * MAX_FILE_BYTES
    /** @returns {Promise<DocumentRecord[]>} */
    async function listDocuments() {
      return clone(store.get().documents)
    }
    /** @param {DocumentImport} input @returns {Promise<DocumentRecord>} */
    async function importDocument({ name, text, replaceId = null }) {
      if (typeof name !== 'string' || !name.trim() || name.length > 200)
        throw new AppError('INVALID_NAME', 'Use a filename with 1–200 characters.')
      const filename = name.trim()
      const extension = /\.(txt|md)$/i.exec(filename)?.[1].toLowerCase()
      if (!extension)
        throw new AppError(
          'UNSUPPORTED_FILE',
          'Only .txt and .md files are supported here. PDF and Word extraction belong in the future backend.',
        )
      if (typeof text !== 'string' || !text.trim())
        throw new AppError('EMPTY_FILE', 'This document has no readable text.')
      if (text.includes('\u0000'))
        throw new AppError(
          'BINARY_FILE',
          'This looks like binary data. Choose a UTF-8 text or Markdown file.',
        )
      const size = bytes(text)
      if (size > MAX_FILE_BYTES)
        throw new AppError('FILE_TOO_LARGE', 'Each file must be 1 MiB or smaller.')
      const old = replaceId ? store.get().documents.find((doc) => doc.id === replaceId) : null
      if (replaceId && !old)
        throw new AppError('NOT_FOUND', 'The document to replace no longer exists.')
      const duplicate = store
        .get()
        .documents.find(
          (doc) =>
            doc.name.toLocaleLowerCase() === filename.toLocaleLowerCase() && doc.id !== replaceId,
        )
      if (duplicate)
        throw new AppError(
          'DUPLICATE',
          'A document with this name already exists. Replace it or keep the current document.',
          { documentId: duplicate.id },
        )
      const total = store
        .get()
        .documents.filter((doc) => doc.id !== replaceId)
        .reduce((sum, doc) => sum + doc.size, 0)
      if (total + size > MAX_TOTAL_BYTES)
        throw new AppError(
          'WORKSPACE_FULL',
          'This workspace allows 5 MiB of source text. Delete a document before adding more.',
        )
      if (!old && store.get().documents.length >= 200)
        throw new AppError('WORKSPACE_FULL', 'The prototype supports up to 200 documents.')
      const stamp = now()
      const doc = {
        id: old?.id || uid('doc'),
        name: filename,
        type: extension,
        text,
        size,
        sample: false,
        revision: old ? old.revision + 1 : 1,
        status: 'imported',
        settings: old?.settings || { size: 800, overlap: 120 },
        createdAt: old?.createdAt || stamp,
        updatedAt: stamp,
        error: null,
      }
      store.update((state) => {
        if (old) {
          state.documents = state.documents.map((item) => (item.id === old.id ? doc : item))
          state.chunks = state.chunks.filter((chunk) => chunk.documentId !== old.id)
        } else state.documents.push(doc)
      })
      const runId = activity.start('ingestion', old ? 'Document replaced' : 'Document imported', {
        documentId: doc.id,
        name: doc.name,
      })
      activity.event(
        runId,
        'Text is available locally',
        { bytes: size, revision: doc.revision, indexed: false },
        'success',
      )
      activity.finish(runId, {
        documentId: doc.id,
        next: 'Preview chunks and create a demo index.',
      })
      return clone(doc)
    }
    /** @param {ProcessDocumentRequest} input @returns {Promise<ProcessDocumentResponse>} */
    async function processDocument({ documentId, settings, signal, onProgress = () => {} }) {
      const doc = store.get().documents.find((item) => item.id === documentId)
      if (!doc) throw new AppError('NOT_FOUND', 'This document no longer exists.')
      if (doc.status === 'processing')
        throw new AppError('BUSY', 'This document is already being processed.')
      const preview = splitText(doc.text, settings)
      const originalRevision = doc.revision
      const originalStatus = doc.status
      const runId = activity.start('ingestion', 'Create demo index', {
        documentId,
        name: doc.name,
        settings,
      })
      function assertCurrent() {
        checkAbort(signal)
        const current = store.get().documents.find((item) => item.id === documentId)
        if (!current || current.revision !== originalRevision)
          throw new AppError(
            'STALE_OPERATION',
            'The document changed during processing. The old operation was discarded.',
          )
        return current
      }
      store.update((state) => {
        const current = state.documents.find((item) => item.id === documentId)
        current.status = 'processing'
        current.error = null
      })
      try {
        onProgress('Splitting real text')
        activity.event(
          runId,
          'Text split into actual chunks',
          { count: preview.length, unit: 'Unicode characters', settings },
          'success',
        )
        await demo.wait(signal, 420)
        assertCurrent()
        demo.maybeFail('ingestion')
        onProgress('Simulating the indexing stage')
        activity.event(runId, 'Demo index stage — no embeddings computed', {
          implementation: 'Local keyword index; no vector database.',
        })
        await demo.wait(signal, 550)
        assertCurrent()
        const revision = originalRevision + 1
        const chunks = preview.map((chunk) => ({
          ...chunk,
          id: `${documentId}_r${revision}_c${chunk.order}`,
          documentId,
          revision,
          indexed: true,
        }))
        const retainedChunks = store.get().chunks.filter((chunk) => chunk.documentId !== documentId)
        if (retainedChunks.length + chunks.length > MAX_WORKSPACE_CHUNKS)
          throw new AppError('INDEX_FULL', 'The workspace has reached its indexed passage limit.')
        store.update((state) => {
          const current = state.documents.find((item) => item.id === documentId)
          Object.assign(current, {
            status: 'ready',
            settings: { size: Number(settings.size), overlap: Number(settings.overlap) },
            revision,
            updatedAt: now(),
            error: null,
          })
          state.chunks = retainedChunks.concat(chunks)
        })
        activity.event(
          runId,
          'New revision ready; old active chunks replaced',
          { revision, chunks: chunks.length },
          'success',
        )
        activity.finish(runId, { documentId, revision, chunks: chunks.length, demo: true })
        return { documentId, revision, chunks: clone(chunks), runId }
      } catch (error) {
        const cancelled = ['CANCELLED', 'STALE_OPERATION'].includes(error.code)
        store.update((state) => {
          const current = state.documents.find((item) => item.id === documentId)
          if (current && current.revision === originalRevision) {
            current.status = originalStatus === 'ready' ? 'ready' : cancelled ? 'imported' : 'error'
            current.error = error.message
          }
        })
        activity.event(runId, error.message, null, cancelled ? 'info' : 'error')
        activity.finish(runId, null, cancelled ? 'cancelled' : 'failed', error.message)
        throw error
      }
    }
    async function deleteDocument(documentId) {
      if (!store.get().documents.some((doc) => doc.id === documentId))
        throw new AppError('NOT_FOUND', 'This document no longer exists.')
      store.update((state) => {
        state.documents = state.documents.filter((doc) => doc.id !== documentId)
        state.chunks = state.chunks.filter((chunk) => chunk.documentId !== documentId)
        state.conversations.forEach((conversation) => {
          if (conversation.documentIds !== null)
            conversation.documentIds = conversation.documentIds.filter((id) => id !== documentId)
        })
      })
      // Historical source snapshots deliberately survive deletion.
    }
    function retrieve({ query, documentIds = null, limit = 4 }) {
      if (typeof query !== 'string' || !query.trim() || query.length > 20000)
        throw new AppError('INVALID_QUERY', 'Enter a search query of 1–20,000 characters.')
      if (!Number.isInteger(limit) || limit < 1 || limit > 10)
        throw new AppError('INVALID_LIMIT', 'Results to retrieve must be between 1 and 10.')
      if (!(
        documentIds === null ||
        (Array.isArray(documentIds) && documentIds.every((id) => typeof id === 'string'))
      ))
        throw new AppError(
          'INVALID_SCOPE',
          'Document scope must be an array of document IDs or null for all documents.',
        )
      if (store.get().settings.simulation.noResults) return []
      const queryTerms = terms(query)
      if (!queryTerms.length) return []
      const ready = store
        .get()
        .documents.filter(
          (doc) => doc.status === 'ready' && (documentIds === null || documentIds.includes(doc.id)),
        )
      const docMap = new Map(ready.map((doc) => [doc.id, doc]))
      return store
        .get()
        .chunks.filter((chunk) => docMap.has(chunk.documentId))
        .map((chunk) => {
          const doc = docMap.get(chunk.documentId)
          const haystack = `${doc.name} ${chunk.text}`.toLocaleLowerCase()
          const matchedTerms = queryTerms.filter((term) => haystack.includes(term))
          return {
            chunkId: chunk.id,
            documentId: doc.id,
            name: doc.name,
            revision: chunk.revision,
            order: chunk.order,
            start: chunk.start,
            end: chunk.end,
            text: chunk.text,
            matchedTerms,
          }
        })
        .filter((result) => result.matchedTerms.length)
        .sort(
          (a, b) =>
            b.matchedTerms.length - a.matchedTerms.length ||
            a.name.localeCompare(b.name) ||
            a.order - b.order,
        )
        .slice(0, limit)
    }
    /** @param {SearchRequest} input @returns {Promise<SearchResponse>} */
    async function searchKnowledge({ query, documentIds = null, limit = 4, signal, runId = null }) {
      const ownRun = !runId
      const id =
        runId || activity.start('retrieval', 'Search knowledge', { query, documentIds, limit })
      try {
        await demo.wait(signal, 360)
        checkAbort(signal)
        const results = retrieve({ query, documentIds, limit })
        activity.event(
          id,
          'Keyword retrieval completed — not vector similarity',
          { query, documentIds, limit, results },
          'success',
        )
        if (ownRun) activity.finish(id, { results, implementation: 'demo-keyword' })
        return { results: clone(results), runId: id, implementation: 'demo-keyword' }
      } catch (error) {
        if (ownRun)
          activity.finish(
            id,
            null,
            error.code === 'CANCELLED' ? 'cancelled' : 'failed',
            error.message,
          )
        throw error
      }
    }
    AI.services.knowledge = {
      listDocuments,
      importDocument,
      processDocument,
      deleteDocument,
      searchKnowledge,
      retrieve,
      previewChunks: splitText,
      MAX_FILE_BYTES,
      MAX_TOTAL_BYTES,
    }
  })(AI)

  // js/services/mcp.js
  /**
   * SIMULATED MCP adapter. This performs local function calls, not MCP traffic.
   * A future host/client belongs behind this boundary, with a real MCP server.
   */
  ;(function (AI) {
    'use strict'
    const { AppError, clone, isObject, checkAbort } = AI.utils
    const store = AI.store
    const activity = AI.services.activity
    const knowledge = AI.services.knowledge
    const tools = [
      {
        name: 'search_documents',
        label: 'Search your knowledge',
        description:
          'Find matching passages in indexed documents. The same retrieval service powers document chat and the search playground.',
        schema: {
          type: 'object',
          properties: {
            query: { type: 'string', description: 'The words to find.' },
            documentIds: {
              type: ['array', 'null'],
              items: { type: 'string' },
              description: 'null means all ready documents.',
            },
            limit: { type: 'integer', minimum: 1, maximum: 10 },
          },
          required: ['query'],
          additionalProperties: false,
        },
        example: { query: 'How does chunk overlap work?', documentIds: null, limit: 3 },
      },
      {
        name: 'list_documents',
        label: 'See what is available',
        description:
          'Return metadata for documents in the shared library, optionally filtered by their processing status.',
        schema: {
          type: 'object',
          properties: {
            status: { type: 'string', enum: ['all', 'ready', 'imported', 'processing', 'error'] },
          },
          additionalProperties: false,
        },
        example: { status: 'all' },
      },
      {
        name: 'get_document',
        label: 'Read one document',
        description:
          'Retrieve the original text and metadata of one document by its stable ID. Read-only; no files are changed.',
        schema: {
          type: 'object',
          properties: { documentId: { type: 'string' } },
          required: ['documentId'],
          additionalProperties: false,
        },
        example: { documentId: 'doc_rag' },
      },
    ]
    function getTool(name) {
      const tool = tools.find((item) => item.name === name)
      if (!tool) throw new AppError('UNKNOWN_TOOL', 'This tool is not available.')
      return tool
    }
    async function listTools() {
      if (!store.get().settings.serverConnected)
        throw new AppError(
          'DISCONNECTED',
          'The simulated server is disconnected. Reconnect it in MCP Tools.',
        )
      return tools.map((tool) => ({
        ...clone(tool),
        enabled: store.get().settings.toolEnabled[tool.name],
      }))
    }
    function assertAvailable(name) {
      getTool(name)
      if (!store.get().settings.serverConnected)
        throw new AppError(
          'DISCONNECTED',
          'The simulated server is disconnected. Reconnect it in MCP Tools.',
        )
      if (!store.get().settings.toolEnabled[name])
        throw new AppError(
          'TOOL_DISABLED',
          `${name} is disabled. Enable it in MCP Tools before running it.`,
        )
    }
    function validateArguments(name, args) {
      const tool = getTool(name)
      if (!isObject(args))
        throw new AppError('INVALID_ARGUMENTS', 'Tool arguments must be a JSON object.')
      const allowed = Object.keys(tool.schema.properties)
      if (Object.keys(args).some((key) => !allowed.includes(key)))
        throw new AppError('INVALID_ARGUMENTS', `Allowed fields: ${allowed.join(', ')}.`)
      if (
        name === 'list_documents' &&
        args.status !== undefined &&
        !tool.schema.properties.status.enum.includes(args.status)
      )
        throw new AppError('INVALID_ARGUMENTS', 'Choose a valid document status.')
      if (
        name === 'get_document' &&
        (typeof args.documentId !== 'string' || !args.documentId || args.documentId.length > 120)
      )
        throw new AppError('INVALID_ARGUMENTS', 'documentId must be a non-empty document ID.')
      if (name === 'search_documents') {
        if (typeof args.query !== 'string' || !args.query.trim() || args.query.length > 20000)
          throw new AppError('INVALID_ARGUMENTS', 'query must contain 1–20,000 characters.')
        if (
          args.limit !== undefined &&
          (!Number.isInteger(args.limit) || args.limit < 1 || args.limit > 10)
        )
          throw new AppError('INVALID_ARGUMENTS', 'limit must be a whole number from 1 to 10.')
        if (
          args.documentIds !== undefined &&
          args.documentIds !== null &&
          (!Array.isArray(args.documentIds) ||
            args.documentIds.length > 200 ||
            !args.documentIds.every((id) => typeof id === 'string'))
        )
          throw new AppError('INVALID_ARGUMENTS', 'documentIds must be an array of IDs or null.')
      }
      return clone(args)
    }
    async function callTool({ name, arguments: args, signal, runId = null }) {
      const ownRun = !runId
      const id =
        runId ||
        activity.start('tool', name, {
          tool: name,
          arguments: args,
          approval: 'Explicit manual test',
        })
      try {
        assertAvailable(name)
        validateArguments(name, args)
        activity.event(id, 'Tool arguments validated', { name, arguments: args }, 'success')
        await AI.services.demo.wait(signal, 500)
        checkAbort(signal)
        assertAvailable(name)
        AI.services.demo.maybeFail('tool')
        let result
        if (name === 'list_documents') {
          result = {
            documents: store
              .get()
              .documents.filter(
                (doc) => !args.status || args.status === 'all' || doc.status === args.status,
              )
              .map(({ id, name: fileName, status, revision, size }) => ({
                id,
                name: fileName,
                status,
                revision,
                size,
              })),
          }
        } else if (name === 'get_document') {
          const doc = store.get().documents.find((item) => item.id === args.documentId)
          if (!doc)
            throw new AppError('NOT_FOUND', 'No document has that ID. Check the Knowledge library.')
          result = { document: clone(doc) }
        } else {
          const response = await knowledge.searchKnowledge({
            query: args.query,
            documentIds: args.documentIds ?? null,
            limit: args.limit ?? 4,
            signal,
            runId: id,
          })
          result = { results: response.results, implementation: response.implementation }
        }
        checkAbort(signal)
        assertAvailable(name)
        activity.event(
          id,
          'Local tool returned a result — MCP simulated',
          { name, result },
          'success',
        )
        if (ownRun) activity.finish(id, result)
        return { result, runId: id }
      } catch (error) {
        if (ownRun) {
          activity.event(id, error.message, null, error.code === 'CANCELLED' ? 'info' : 'error')
          activity.finish(
            id,
            null,
            error.code === 'CANCELLED' ? 'cancelled' : 'failed',
            error.message,
          )
        }
        throw error
      }
    }
    AI.services.mcp = { tools, getTool, listTools, validateArguments, assertAvailable, callTool }
  })(AI)

  // js/services/chat.js
  /**
   * Deterministic chat demo. No model API call and no hidden model reasoning.
   * sendMessage owns the response lifecycle and checks cancellation before writes.
   * @param {Object} options
   * @param {string} options.conversationId
   * @param {string} options.text
   * @param {AbortSignal} options.signal
   * @param {(request:Object, signal:AbortSignal)=>Promise<boolean>} options.requestApproval
   */
  ;(function (AI) {
    'use strict'
    const { uid, now, clone, checkAbort, AppError, delay } = AI.utils
    const store = AI.store
    const activity = AI.services.activity
    const busyConversations = new Set()
    function extractiveResponse(sources) {
      if (!sources.length)
        return 'No matching passages were found in the selected ready documents. Try a more specific keyword, choose a different source, or index a document first.\n\nThis demonstration does not invent an answer when retrieval finds no evidence.'
      const passages = sources.slice(0, 3).map((source, index) => {
        // Show the exact source excerpt rather than an invented semantic summary.
        const excerpt = source.text.slice(0, 430).trim()
        return `[${index + 1}] ${source.name}\n“${excerpt}${source.text.length > 430 ? '…' : ''}”`
      })
      return `Here are the matching passages from your knowledge base.\n\n${passages.join('\n\n')}\n\nThese are source excerpts, not an AI-generated summary. Open a source below to inspect its full chunk.`
    }
    function plainResponse(text) {
      if (/\brag\b|retrieval|embedding/i.test(text))
        return 'RAG connects retrieval to generation: find relevant passages, add them to the model input, then generate an answer grounded in that context.\n\nSwitch to Documents to search the sample knowledge base and inspect the actual chunks. This plain-chat explanation is a scripted example, not a live model response.'
      if (/\bmcp\b|tool/i.test(text))
        return 'Think of an MCP tool as a named capability with structured arguments and a result. The application coordinates the request; the server provides the capability.\n\nSwitch to Tools to approve a simulated search_documents call and see its input and output. This answer is a scripted example.'
      if (/vue|symfony|frontend|backend/i.test(text))
        return 'The intended boundary is Vue for the interface and Symfony for the application API. Document processing, retrieval, model access, and MCP orchestration sit behind the service layer.\n\nThe source ZIP includes a migration guide. This is a scripted prototype response, not advice produced by a connected model.'
      return 'You are in plain-chat mode. The conversation controls work, but no language model is connected, so this prototype cannot intelligently answer arbitrary questions.\n\nTry asking about RAG, MCP, or Vue and Symfony for a scripted explanation. Or switch to Documents to retrieve actual passages from the library.'
    }
    function chooseTool(text, documentIds) {
      if (/\b(list|show)\b.*\b(files|documents|library)\b|what documents/i.test(text))
        return { name: 'list_documents', arguments: { status: 'all' } }
      if (/\b(read|open|get)\b/i.test(text)) {
        const doc = store
          .get()
          .documents.find(
            (item) =>
              text.includes(item.id) ||
              text.toLocaleLowerCase().includes(item.name.toLocaleLowerCase()),
          )
        if (doc) return { name: 'get_document', arguments: { documentId: doc.id } }
      }
      return { name: 'search_documents', arguments: { query: text, documentIds, limit: 4 } }
    }
    const sendRejections = {
      NOT_FOUND: 'This conversation no longer exists.',
      BUSY: 'A response is already running in this conversation.',
      INVALID_MESSAGE: 'Enter a message of 1–20,000 characters.',
      CONVERSATION_FULL: 'Start a new conversation. This conversation has no room for a reply.',
    }

    function getSendRejection(conversationId, text) {
      const conversation = store.get().conversations.find((item) => item.id === conversationId)
      if (!conversation) return 'NOT_FOUND'
      if (busyConversations.has(conversationId)) return 'BUSY'
      if (typeof text !== 'string' || !text.trim() || text.length > 20000)
        return 'INVALID_MESSAGE'
      // A submission adds both the question and the answer.
      if (conversation.messages.length + 2 > MAX_CONVERSATION_MESSAGES)
        return 'CONVERSATION_FULL'
    }

    async function sendMessage({
      conversationId,
      text,
      signal,
      onStatus = () => {},
      requestApproval,
    }) {
      const rejection = getSendRejection(conversationId, text)
      if (rejection) throw new AppError(rejection, sendRejections[rejection])
      const conversation = store.get().conversations.find((item) => item.id === conversationId)
      const mode = conversation.mode
      const documentIds = clone(conversation.documentIds)
      const answerId = uid('message')
      const runId = activity.start(
        'chat',
        mode === 'plain'
          ? 'Plain chat'
          : mode === 'documents'
            ? 'Document-assisted chat'
            : 'Tool-assisted chat',
        { conversationId, question: text.trim(), mode, documentIds },
      )
      busyConversations.add(conversationId)
      const stamp = now()
      store.update((state) => {
        const current = state.conversations.find((item) => item.id === conversationId)
        if (
          !current.messages.length &&
          !current.titleEdited &&
          current.title === DEFAULT_CONVERSATION_TITLE
        )
          current.title = text.trim().slice(0, 60)
        current.draft = ''
        current.updatedAt = stamp
        current.messages.push({
          id: uid('message'),
          role: 'user',
          content: text.trim(),
          status: 'complete',
          mode,
          sources: [],
          runId,
          createdAt: stamp,
        })
        current.messages.push({
          id: answerId,
          role: 'assistant',
          content: '',
          status: 'pending',
          mode,
          sources: [],
          runId,
          createdAt: stamp,
        })
      })
      function currentAnswer() {
        checkAbort(signal)
        const current = store.get().conversations.find((item) => item.id === conversationId)
        const message = current?.messages.find((item) => item.id === answerId)
        if (!message) throw new AppError('CANCELLED', 'The conversation was removed.')
        return message
      }
      try {
        onStatus('Preparing demo')
        activity.event(runId, 'User message received', { mode }, 'success')
        await AI.services.demo.wait(signal, 240)
        currentAnswer()
        AI.services.demo.maybeFail('chat')
        let sources = []
        let response
        if (mode === 'plain') {
          response = plainResponse(text)
        } else if (mode === 'documents') {
          onStatus('Retrieving passages')
          const result = await AI.services.knowledge.searchKnowledge({
            query: text,
            documentIds,
            limit: 4,
            signal,
            runId,
          })
          sources = result.results
          response = extractiveResponse(sources)
        } else {
          onStatus('Discovering demo tools')
          const available = await AI.services.mcp.listTools()
          activity.event(runId, 'Simulated tool discovery', {
            available: available.filter((tool) => tool.enabled).map((tool) => tool.name),
          })
          const request = chooseTool(text, documentIds)
          AI.services.mcp.assertAvailable(request.name)
          AI.services.mcp.validateArguments(request.name, request.arguments)
          activity.event(runId, 'Rule-based tool request — not model-selected', request)
          activity.setStatus(runId, 'awaiting_approval')
          onStatus('Awaiting your approval')
          if (typeof requestApproval !== 'function')
            throw new AppError('APPROVAL_REQUIRED', 'A tool call requires explicit approval.')
          const approved = await requestApproval({ ...request, runId }, signal)
          currentAnswer()
          activity.event(
            runId,
            approved ? 'You approved this call' : 'You rejected this call',
            { approved },
            approved ? 'success' : 'info',
          )
          if (!approved)
            throw new AppError('REJECTED', 'You rejected the tool request. Nothing was executed.')
          activity.setStatus(runId, 'running')
          onStatus(`Running ${request.name}`)
          const { result } = await AI.services.mcp.callTool({
            name: request.name,
            arguments: request.arguments,
            signal,
            runId,
          })
          if (request.name === 'search_documents') {
            sources = result.results
            response = extractiveResponse(sources)
          } else if (request.name === 'list_documents') {
            response = result.documents.length
              ? `The tool returned ${result.documents.length} document${result.documents.length === 1 ? '' : 's'} in your local library:\n\n${result.documents.map((doc, index) => `${index + 1}. ${doc.name}\n   ${doc.status === 'ready' ? 'Ready (demo)' : doc.status} · ${doc.id}`).join('\n\n')}\n\nThis list comes from the shared library. Tool transport and this response are simulated.`
              : 'The tool returned an empty library. Add a document in Knowledge to get started.'
          } else
            response = `The tool returned ${result.document.name} (revision ${result.document.revision}).\n\n${result.document.text.slice(0, 5000)}${result.document.text.length > 5000 ? '\n\n[Preview limited to 5,000 characters. Full text is in the tool result.]' : ''}\n\nThis is the original document text, not a model-generated answer.`
        }
        currentAnswer()
        const modelInput = {
          instruction:
            'DEMO ONLY. In a real integration: answer using the supplied context, cite sources, and acknowledge missing evidence.',
          question: text,
          context: sources.map((source) => ({ chunkId: source.chunkId, text: source.text })),
        }
        activity.event(runId, 'Composed model-input example — not sent to a model', modelInput)
        onStatus('Preparing demo response')
        store.update(() => {
          currentAnswer().sources = clone(sources)
        })
        // Deliberately simulated reveal. Abort is checked before every state write.
        const step = Math.max(60, Math.ceil(response.length / 12))
        for (let length = step; length < response.length; length += step) {
          await delay(store.get().settings.simulation.slow ? 150 : 28, signal)
          store.update(() => {
            currentAnswer().content = response.slice(0, length)
          })
        }
        store.update(() => {
          Object.assign(currentAnswer(), { content: response, status: 'complete' })
        })
        activity.event(
          runId,
          'Demonstration response completed',
          { sources: sources.map((source) => source.chunkId) },
          'success',
        )
        activity.finish(runId, { messageId: answerId, content: response, sources })
        return { messageId: answerId, runId, sources }
      } catch (error) {
        const status =
          error.code === 'CANCELLED'
            ? 'cancelled'
            : error.code === 'REJECTED'
              ? 'rejected'
              : 'failed'
        store.update((state) => {
          const message = state.conversations
            .find((item) => item.id === conversationId)
            ?.messages.find((item) => item.id === answerId)
          if (message) {
            message.status = status
            message.content =
              status === 'cancelled'
                ? `${message.content ? `${message.content}\n\n` : ''}Response stopped. No further work will be performed.`
                : error.message
          }
        })
        activity.event(runId, error.message, null, status === 'failed' ? 'error' : 'info')
        activity.finish(runId, null, status, error.message)
        if (status === 'failed') throw error
        return { runId, status }
      } finally {
        busyConversations.delete(conversationId)
        onStatus('')
      }
    }
    AI.services.chat = { sendMessage, getSendRejection, isBusy: (id) => busyConversations.has(id) }
  })(AI)
  return AI
}
