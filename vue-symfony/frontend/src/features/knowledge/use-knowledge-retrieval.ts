import { computed, ref, shallowRef, watch } from 'vue'
import { useRouter } from 'vue-router'

import type { WorkspaceSearchRequest, WorkspaceSource } from '@/features/workspace/workspace-types'
import { ROUTE_NAME } from '@/router/route-names'
import type { WorkspaceStore } from '@/stores/workspace'

export function useKnowledgeRetrieval(workspace: WorkspaceStore) {
  const router = useRouter()
  const query = ref('')
  const scope = ref('')
  const limit = ref(4)
  const pending = ref(false)
  const error = ref('')
  const response = shallowRef<{
    request: WorkspaceSearchRequest
    results: WorkspaceSource[]
    runId: string
  }>()
  const readyDocuments = computed(() =>
    workspace.state.documents.filter(({ status }) => status === 'ready'),
  )
  const run = computed(() => workspace.state.runs.find(({ id }) => id === response.value?.runId))

  watch(readyDocuments, (documents) => {
    if (scope.value && !documents.some(({ id }) => id === scope.value)) scope.value = ''
  })

  async function search() {
    if (!query.value.trim() || workspace.knowledgeBusy) return

    const request = {
      query: query.value.trim(),
      documentIds: scope.value ? [scope.value] : null,
      limit: limit.value,
    }
    pending.value = true
    error.value = ''
    response.value = undefined
    try {
      const outcome = await workspace.searchDocuments(request)
      if (typeof outcome === 'string') error.value = outcome
      else response.value = { ...outcome, request }
    } finally {
      pending.value = false
    }
  }

  async function askInChat() {
    if (!response.value) return
    const { query, documentIds } = response.value.request
    if (!workspace.prepareDocumentQuestion(query, documentIds)) {
      error.value = 'DRAFT_LIMIT'
      return
    }
    await router.push({ name: ROUTE_NAME.chat })
  }

  return { askInChat, error, limit, pending, query, readyDocuments, response, run, scope, search }
}
