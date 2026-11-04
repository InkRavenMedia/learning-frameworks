import { nextTick, onMounted, ref, watch } from 'vue'
import type { Ref } from 'vue'

import type { ChatMessageData } from '@/types/chat'

export function useChatMessagesAutoScroll(messages: Readonly<Ref<readonly ChatMessageData[]>>) {
  const messagesElement = ref<HTMLElement | null>(null)
  const latestMessageMarker = ref<HTMLElement | null>(null)

  function isNearLatestMessage() {
    const scrollContainer = messagesElement.value?.parentElement

    if (!scrollContainer) {
      return true
    }

    const distanceFromBottom =
      scrollContainer.scrollHeight - scrollContainer.scrollTop - scrollContainer.clientHeight

    return distanceFromBottom <= 80
  }

  function scrollToLatestMessage() {
    latestMessageMarker.value?.scrollIntoView?.({ block: 'end' })
  }

  watch(
    () => {
      const latestMessage = messages.value[messages.value.length - 1]

      return {
        count: messages.value.length,
        content: latestMessage?.content,
        status: latestMessage?.status,
        sourceCount: latestMessage?.sources.length,
      }
    },
    async (currentMessages, previousMessages) => {
      const shouldScroll = previousMessages.count === 0 || isNearLatestMessage()

      await nextTick()

      if (shouldScroll && currentMessages.count > 0) {
        scrollToLatestMessage()
      }
    },
  )

  onMounted(() => {
    if (messages.value.length > 0) {
      scrollToLatestMessage()
    }
  })

  return {
    messagesElement,
    latestMessageMarker,
  }
}
