import { createRouter, createWebHistory } from 'vue-router'

import { HEADER_TRANSLATION } from '@/features/header/header-config'
import { PAGE_SECTION_TRANSLATION } from '@/features/layout/page-section-config'
import ActivityView from '@/views/ActivityView/ActivityView.vue'
import KnowledgeView from '@/views/KnowledgeView/KnowledgeView.vue'
import McpToolsView from '@/views/McpToolsView/McpToolsView.vue'
import ChatView from '@/views/ChatView/ChatView.vue'

import { ROUTE_NAME } from './route-names'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      redirect: { name: ROUTE_NAME.chat },
    },
    {
      path: '/chat',
      name: ROUTE_NAME.chat,
      component: ChatView,
      meta: {
        navigation: {
          translationKey: HEADER_TRANSLATION.chat,
          order: 1,
        },
        sectionLabelKey: PAGE_SECTION_TRANSLATION.conversation,
      },
    },
    {
      path: '/knowledge',
      name: 'knowledge',
      component: KnowledgeView,
      meta: {
        navigation: {
          translationKey: HEADER_TRANSLATION.knowledge,
          order: 2,
        },
        sectionLabelKey: PAGE_SECTION_TRANSLATION.workspace,
      },
    },
    {
      path: '/mcp',
      name: 'mcp',
      component: McpToolsView,
      meta: {
        navigation: {
          translationKey: HEADER_TRANSLATION.mcpTools,
          order: 3,
        },
        sectionLabelKey: PAGE_SECTION_TRANSLATION.toolWorkbench,
      },
    },
    {
      path: '/activity',
      name: 'activity',
      component: ActivityView,
      meta: {
        navigation: {
          translationKey: HEADER_TRANSLATION.activity,
          order: 4,
        },
        sectionLabelKey: PAGE_SECTION_TRANSLATION.workspace,
      },
    },
  ],
})

export default router
