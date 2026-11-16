import { computed } from 'vue'

import { HEADER_TRANSLATION } from '@/features/header/header-config'
import type { WorkspaceToolName } from '@/features/workspace/workspace-types'
import { useTranslations } from '@/i18n/use-translations'

const ERROR_TRANSLATION = new Map([
  ['INVALID_JSON', 'mcp.errors.json'],
  ['INVALID_ARGUMENTS', 'mcp.errors.arguments'],
  ['ARGUMENTS_TOO_LONG', 'mcp.errors.tooLong'],
  ['DISCONNECTED', 'mcp.errors.disconnected'],
  ['TOOL_DISABLED', 'mcp.errors.disabled'],
  ['NOT_FOUND', 'mcp.errors.notFound'],
  ['BUSY', 'mcp.errors.busy'],
])

export function useMcpTranslations() {
  const { translate } = useTranslations()

  return computed(() => ({
    heading: translate(HEADER_TRANSLATION.mcpTools),
    eyebrow: translate('mcp.eyebrow'),
    intro: translate('mcp.intro'),
    openChat: translate('mcp.openChat'),
    serverTitle: translate('mcp.serverTitle'),
    serverDetail: translate('mcp.serverDetail'),
    connected: translate('mcp.connected'),
    disconnected: translate('mcp.disconnected'),
    connect: translate('mcp.connect'),
    disconnect: translate('mcp.disconnect'),
    availableTools: translate('mcp.availableTools'),
    enabled: translate('mcp.enabled'),
    disabled: translate('mcp.disabled'),
    enableTool: translate('mcp.enableTool'),
    inputSchema: translate('mcp.inputSchema'),
    arguments: translate('mcp.arguments'),
    resetExample: translate('mcp.resetExample'),
    run: translate('mcp.run'),
    stop: translate('mcp.stop'),
    approvalNote: translate('mcp.approvalNote'),
    connectToRun: translate('mcp.connectToRun'),
    enableToRun: translate('mcp.enableToRun'),
    running: translate('mcp.running'),
    complete: translate('mcp.complete'),
    cancelled: translate('mcp.cancelled'),
    result: translate('mcp.result'),
    tools: {
      search_documents: {
        title: translate('mcp.tools.search_documents.title'),
        description: translate('mcp.tools.search_documents.description'),
      },
      list_documents: {
        title: translate('mcp.tools.list_documents.title'),
        description: translate('mcp.tools.list_documents.description'),
      },
      get_document: {
        title: translate('mcp.tools.get_document.title'),
        description: translate('mcp.tools.get_document.description'),
      },
    } satisfies Record<WorkspaceToolName, { title: string; description: string }>,
    error: (code: string) => translate(ERROR_TRANSLATION.get(code) ?? 'mcp.errors.unknown'),
  }))
}
