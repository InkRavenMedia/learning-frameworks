import { createRouter, createWebHistory } from 'vue-router'

import { HEADER_TRANSLATION } from '@/features/header/header-config'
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
      meta: { navigation: { translationKey: HEADER_TRANSLATION.chat, order: 1 } },
    },
  ],
})

export default router
