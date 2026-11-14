export default {
  view: {
    close: 'Close',
    conversationLimit: 'Delete a conversation before starting another.',
    conversationName: 'Conversation name',
    save: 'Save',
    cancel: 'Cancel',
    deleteDescription: 'Delete “{title}” and its messages? Related activity records will remain.',
    sourceRevision: 'Revision {revision} · excerpt {order}',
    sendRejection: {
      notFound: 'This conversation no longer exists.',
      busy: 'Wait for the current response before sending another message.',
      invalidMessage: 'Enter a message of 1–20,000 characters.',
      conversationFull: 'This conversation is full. Start a new one to continue.',
    },
  },
  header: {
    conversationLabel: '01 / THE CONVERSATION',
    defaultModelLabel: 'Demo model',
  },
  conversationSidebar: {
    historyLabel: 'Conversation history',
    heading: 'YOUR SPACE',
    newConversation: 'New exploration',
    defaultConversationTitle: 'New exploration',
    conversationsLabel: 'CONVERSATIONS',
    rename: 'Rename',
    delete: 'Delete',
    noteEyebrow: 'A LOCAL LITTLE LAB.',
    noteDescription:
      'Your files stay in this browser. Try things, take them apart, and see what happens.',
    workspaceAndBackups: 'Workspace & backups',
  },
  contextSidebar: {
    label: 'How this mode works',
    eyebrow: 'BEHIND THE ANSWER',
    knowledge: {
      heading: 'YOUR KNOWLEDGE',
      readyDocuments: 'Ready documents',
      indexedChunks: 'Indexed chunks · demo',
      exploreLibrary: 'Explore library',
    },
    noticeTitle: 'MADE FOR UNDERSTANDING',
    modes: {
      plain: {
        heading: 'Just the\nconversation.',
        description: 'Explore the chat interface without document retrieval or tool calls.',
        steps: {
          question: {
            title: 'Your question',
            description: 'A message and its conversation.',
          },
          response: {
            title: 'Scripted response',
            description: 'No retrieval. No tools. No model.',
          },
          inspect: {
            title: 'Inspect the run',
            description: 'The same activity record, end to end.',
          },
        },
        notice: 'Answers are scripted examples. Try Documents to work with your own text.',
      },
      documents: {
        heading: 'Context makes\nthe difference.',
        description: 'Follow a question all the way back to its source.',
        steps: {
          question: {
            title: 'Your question',
            description: 'Start with something you want to know.',
          },
          context: {
            title: 'Find context',
            description: 'Match words in your indexed chunks.',
          },
          evidence: {
            title: 'Show the evidence',
            description: 'Read a demo answer with real sources.',
          },
        },
        notice:
          'Retrieval uses keyword matching, not vector similarity. Every source opens a real chunk.',
      },
      tools: {
        heading: 'A little help\nfrom your tools.',
        description: 'See what the assistant requests. You decide what runs.',
        steps: {
          request: {
            title: 'Request a tool',
            description: 'A rule-based stand-in for model selection.',
          },
          approve: {
            title: 'You approve',
            description: 'Inspect the arguments before execution.',
          },
          result: {
            title: 'Use the result',
            description: 'A local result becomes answer context.',
          },
        },
        notice:
          'MCP is simulated. All chat-initiated calls require your approval. No network traffic.',
      },
    },
  },
  composer: {
    label: 'Message composer',
    messageLabel: 'Your message',
    send: 'Send',
    keyboardHint: '↵ SEND / SHIFT + ↵ NEW LINE',
    disclaimer: {
      model: 'Simulated AI. Real curiosity. No model is connected.',
      privacy: 'LOCAL / PRIVATE',
    },
    placeholders: {
      plain: 'Start a conversation…',
      documents: 'Ask something of your knowledge…',
      tools: 'Ask your tools to find something…',
    },
  },
  modeSelector: {
    label: 'Conversation mode',
    modes: {
      plain: 'Plain chat',
      documents: 'Documents',
      tools: 'Tools',
    },
  },
  messages: {
    sectionLabel: 'Conversation messages',
    message: {
      assistantAuthorLabel: 'AI LAB',
      userAuthorLabel: 'YOU',
      demoLabel: 'DEMO',
      sourcesLabel: 'Message sources',
      sourceReference: 'Chunk {order}',
      statuses: {
        pending: 'Preparing demo response…',
        cancelled: 'Response cancelled.',
        failed: 'Response failed. Try again.',
        rejected: 'Response could not be provided. Revise your message and try again.',
      },
    },
    welcome: {
      heading: {
        primary: 'Ask better.',
        emphasis: 'Go deeper.',
      },
      figureLabel: 'FIG. 01 / THE SPACE BETWEEN',
      description: {
        introduction: 'A little space for big questions.',
        capabilities: 'Connect your knowledge. Explore your tools.',
        conclusion: 'Understand what happens in between.',
      },
    },
  },
  suggestions: {
    label: 'Example questions',
    plain: {
      rag: 'What is RAG, in simple terms?',
      mcp: 'How do MCP tools work?',
      architecture: 'What belongs in Vue and Symfony?',
    },
    documents: {
      ragWorkflow: 'How does RAG turn documents into answers?',
      mcpDifference: 'What is the difference between MCP and RAG?',
      migration: 'How do I migrate this app to Vue and Symfony?',
    },
    tools: {
      listDocuments: 'List all documents in my library.',
      searchOverlap: 'Search my notes for chunk overlap.',
      readMcp: 'Read doc_mcp.',
    },
  },
}
