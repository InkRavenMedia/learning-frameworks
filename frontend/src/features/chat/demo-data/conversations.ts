import type { ChatConversationState } from '@/types/chat'

export const createDemoConversations = function (): ChatConversationState[] {
  return [
    {
      id: 'conversation-demo-1',
      title: 'Sample knowledge chat first',
      messages: [
        {
          id: 'message-demo-1',
          role: 'user',
          content: 'What is Vue reactivity?',
          mode: 'plain',
          status: 'complete',
          sources: [],
        },
        {
          id: 'message-demo-2',
          role: 'assistant',
          content: 'Demo reply: Vue updates the interface when reactive data changes.',
          mode: 'plain',
          status: 'complete',
          sources: [],
        },
      ],
    },
    {
      id: 'conversation-demo-2',
      title: 'Sample knowledge chat second',
      messages: [
        {
          id: 'message-demo-3',
          role: 'user',
          content: 'Can you show a response with a source?',
          mode: 'documents',
          status: 'complete',
          sources: [],
        },
        {
          id: 'message-demo-4',
          role: 'assistant',
          content: 'This is a simulated response with a sample source.',
          mode: 'documents',
          status: 'complete',
          sources: [
            {
              id: 'source-demo-1',
              name: 'Demo notes',
              order: 1,
            },
          ],
        },
      ],
    },
  ]
}
