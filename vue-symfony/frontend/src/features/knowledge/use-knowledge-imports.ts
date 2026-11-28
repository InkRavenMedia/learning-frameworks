import { onBeforeUnmount, ref, shallowRef } from 'vue'

import type { WorkspaceStore } from '@/stores/workspace'

type DocumentInput = File | { name: string; text: string }

export function useKnowledgeImports(workspace: WorkspaceStore) {
  const importing = ref(false)
  const replacement = shallowRef<{ name: string; resolve: (replace: boolean) => void }>()
  let disposed = false

  function resolveReplacement(replace: boolean) {
    const confirmation = replacement.value
    replacement.value = undefined
    confirmation?.resolve(replace)
  }

  async function importDocument(input: DocumentInput) {
    const outcome = await workspace.importKnowledgeDocument(input)
    if (outcome !== 'DUPLICATE' || disposed) return outcome

    const existing = workspace.state.documents.find(
      ({ name }) => name.toLocaleLowerCase() === input.name.trim().toLocaleLowerCase(),
    )
    if (!existing) return outcome

    const replace = await new Promise<boolean>((resolve) => {
      replacement.value = { name: existing.name, resolve }
    })
    if (!replace || disposed) return 'CANCELLED'
    return workspace.importKnowledgeDocument(input, existing.id)
  }

  async function importDocuments(inputs: DocumentInput[]) {
    const outcomes: { name: string; result: Awaited<ReturnType<typeof importDocument>> }[] = []
    if (importing.value || workspace.knowledgeBusy) return outcomes

    importing.value = true
    try {
      for (const input of inputs) {
        if (disposed) break
        const result = await importDocument(input)
        outcomes.push({ name: input.name, result })
      }
      return outcomes
    } finally {
      importing.value = false
    }
  }

  onBeforeUnmount(() => {
    disposed = true
    resolveReplacement(false)
    workspace.stopKnowledgeOperation()
  })

  return { importing, importDocuments, replacement, resolveReplacement }
}
