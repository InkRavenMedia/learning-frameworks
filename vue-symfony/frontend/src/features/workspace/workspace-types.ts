import type { ChatMode, ChatMessageStatus } from '@/types/chat'
import type { WorkspaceStorageStatus } from './workspace-config'

export type FailureTarget = '' | 'ingestion' | 'chat' | 'tool'
export type ChatSendRejection = 'NOT_FOUND' | 'BUSY' | 'INVALID_MESSAGE' | 'CONVERSATION_FULL'
export type WorkspaceToolName = 'search_documents' | 'list_documents' | 'get_document'

export interface WorkspaceTool {
  name: WorkspaceToolName
  schema: Record<string, unknown>
  example: Record<string, unknown>
}

export interface WorkspaceToolResult {
  result: unknown
  runId: string
}

export type WorkspaceToolTestOutcome = WorkspaceToolResult | { error: string }

export interface WorkspaceSource {
  chunkId: string
  documentId: string
  name: string
  revision: number
  order: number
  start: number
  end: number
  text: string
  matchedTerms: string[]
}

export interface WorkspaceMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  status: ChatMessageStatus
  mode: ChatMode
  sources: WorkspaceSource[]
  runId: string | null
  createdAt: string
}

export interface WorkspaceConversation {
  id: string
  title: string
  titleEdited?: boolean
  createdAt: string
  updatedAt: string
  mode: ChatMode
  documentIds: string[] | null
  draft: string
  messages: WorkspaceMessage[]
}

export interface WorkspaceDocument {
  id: string
  name: string
  type: 'txt' | 'md'
  text: string
  size: number
  sample: boolean
  revision: number
  status: 'imported' | 'processing' | 'ready' | 'error'
  settings: { size: number; overlap: number }
  createdAt: string
  updatedAt: string
  error: string | null
}

export interface WorkspaceChunk {
  id: string
  documentId: string
  revision: number
  order: number
  start: number
  end: number
  text: string
  indexed: true
}

export type WorkspaceChunkSettings = WorkspaceDocument['settings']
export type WorkspaceChunkPreview = Pick<WorkspaceChunk, 'order' | 'start' | 'end' | 'text'>

export interface WorkspaceSearchRequest {
  query: string
  documentIds: string[] | null
  limit: number
}

export interface WorkspaceRun {
  id: string
  type: 'chat' | 'ingestion' | 'retrieval' | 'tool'
  title: string
  status: 'running' | 'awaiting_approval' | 'success' | 'failed' | 'cancelled' | 'rejected'
  startedAt: string
  endedAt: string | null
  input: unknown
  output: unknown
  error: string | null
  events: { at: string; label: string; status: 'info' | 'success' | 'error'; data: unknown }[]
}

export interface WorkspaceState {
  schemaVersion: 1
  documents: WorkspaceDocument[]
  chunks: WorkspaceChunk[]
  conversations: WorkspaceConversation[]
  runs: WorkspaceRun[]
  settings: {
    activeConversationId: string
    serverConnected: boolean
    toolEnabled: Record<WorkspaceToolName, boolean>
    simulation: { slow: boolean; noResults: boolean; failNext: FailureTarget }
  }
}

export interface ToolApprovalRequest {
  name: string
  arguments: Record<string, unknown>
  runId: string
}

export interface WorkspaceEngine {
  store: {
    get(): WorkspaceState
    update(mutator: (state: WorkspaceState) => void): void
    subscribe(listener: (state: WorkspaceState) => void): () => void
    status(): { status: WorkspaceStorageStatus; warning: string }
    createConversation(): WorkspaceConversation
    export(): string
    import(input: unknown): void
    reset(): void
    validateState(input: unknown): WorkspaceState
    flush(): void
    dispose(): void
  }
  utils: { download(filename: string, text: string, type?: string): void }
  services: {
    demo: {
      wait(signal?: AbortSignal, milliseconds?: number): Promise<void>
      maybeFail(type: string): void
    }
    chat: {
      getSendRejection(conversationId: string, text: string): ChatSendRejection | undefined
      sendMessage(options: {
        conversationId: string
        text: string
        signal?: AbortSignal
        requestApproval?: (request: ToolApprovalRequest, signal?: AbortSignal) => Promise<boolean>
      }): Promise<unknown>
    }
    knowledge: {
      readonly MAX_FILE_BYTES: number
      previewChunks(text: string, settings: WorkspaceChunkSettings): WorkspaceChunkPreview[]
      importDocument(input: {
        name: string
        text: string
        replaceId?: string
      }): Promise<WorkspaceDocument>
      processDocument(input: {
        documentId: string
        settings: { size: number; overlap: number }
        signal?: AbortSignal
      }): Promise<unknown>
      deleteDocument(documentId: string): Promise<void>
      searchKnowledge(
        input: { query: string; signal?: AbortSignal } & Partial<
          Omit<WorkspaceSearchRequest, 'query'>
        >,
      ): Promise<{ results: WorkspaceSource[]; runId: string }>
    }
    mcp: {
      readonly tools: readonly WorkspaceTool[]
      callTool(input: {
        name: WorkspaceToolName
        arguments: unknown
        signal?: AbortSignal
      }): Promise<WorkspaceToolResult>
    }
  }
}
