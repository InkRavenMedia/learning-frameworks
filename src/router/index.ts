import { createRouter, createWebHistory } from 'vue-router'

import { HEADER_TRANSLATION } from '@/features/header/header-config'
import ActivityView from '@/views/ActivityView/ActivityView.vue'
import KnowledgeView from '@/views/KnowledgeView/KnowledgeView.vue'
import McpToolsView from '@/views/McpToolsView/McpToolsView.vue'
import ChatView from '@/views/ChatView/ChatView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      redirect: { name: 'chat' },
    },
    {
      path: '/chat',
      name: 'chat',
      component: ChatView,
      meta: {
        navigation: {
          translationKey: HEADER_TRANSLATION.chat,
          order: 1,
        },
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
      },
    },
  ],
})

export default router
