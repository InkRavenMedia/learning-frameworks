import { computed, nextTick, onMounted, watch, type Ref } from 'vue'

import type { ChatMessageData } from '@/types/chat'

export function useChatMessagesAutoScroll(
  scrollContainer: Readonly<Ref<HTMLElement | null>>,
  conversationId: Readonly<Ref<string>>,
  messages: Readonly<Ref<readonly ChatMessageData[]>>,
) {
  const latest = computed(() => messages.value[messages.value.length - 1])

  function scrollToLatest() {
    const container = scrollContainer.value
    if (container) container.scrollTop = container.scrollHeight
  }

  watch(
    [
      conversationId,
      () => messages.value.length,
      () => latest.value?.id,
      () => latest.value?.content,
      () => latest.value?.status,
      () => latest.value?.sources.length,
    ],
    async ([id, , messageId], [previousId, previousCount], onCleanup) => {
      const container = scrollContainer.value
      if (!container) return

      const distanceFromBottom =
        container.scrollHeight - container.scrollTop - container.clientHeight

      if (id !== previousId || (messageId && (previousCount === 0 || distanceFromBottom <= 80))) {
        let current = true
        onCleanup(() => {
          current = false
        })
        await nextTick()
        if (current) scrollToLatest()
      }
    },
  )

  onMounted(() => {
    if (messages.value.length) scrollToLatest()
  })
}
