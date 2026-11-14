export default {
  view: {
    close: 'Schließen',
    conversationLimit: 'Lösche eine Unterhaltung, bevor du eine neue beginnst.',
    conversationName: 'Name der Unterhaltung',
    save: 'Speichern',
    cancel: 'Abbrechen',
    deleteDescription:
      '„{title}“ und die zugehörigen Nachrichten löschen? Die Aktivitätseinträge bleiben erhalten.',
    sourceRevision: 'Revision {revision} · Auszug {order}',
    sendRejection: {
      notFound: 'Diese Unterhaltung existiert nicht mehr.',
      busy: 'Warte auf die aktuelle Antwort, bevor du eine weitere Nachricht sendest.',
      invalidMessage: 'Gib eine Nachricht mit 1–20.000 Zeichen ein.',
      conversationFull: 'Diese Unterhaltung ist voll. Beginne eine neue, um fortzufahren.',
    },
  },
  header: {
    conversationLabel: '01 / DAS GESPRÄCH',
    defaultModelLabel: 'Demo-Modell',
  },
  conversationSidebar: {
    historyLabel: 'Unterhaltungsverlauf',
    heading: 'DEIN BEREICH',
    newConversation: 'Neue Erkundung',
    defaultConversationTitle: 'Neue Erkundung',
    conversationsLabel: 'UNTERHALTUNGEN',
    rename: 'Umbenennen',
    delete: 'Löschen',
    noteEyebrow: 'EIN KLEINES LOKALES LABOR.',
    noteDescription:
      'Deine Dateien bleiben in diesem Browser. Probiere Dinge aus, zerlege sie und sieh, was passiert.',
    workspaceAndBackups: 'Arbeitsbereich & Sicherungen',
  },
  contextSidebar: {
    label: 'So funktioniert dieser Modus',
    eyebrow: 'HINTER DER ANTWORT',
    knowledge: {
      heading: 'DEIN WISSEN',
      readyDocuments: 'Verfügbare Dokumente',
      indexedChunks: 'Indexierte Abschnitte · Demo',
      exploreLibrary: 'Bibliothek erkunden',
    },
    noticeTitle: 'ZUM VERSTEHEN GEMACHT',
    modes: {
      plain: {
        heading: 'Nur das\nGespräch.',
        description: 'Erkunde den Chat ohne Dokumentensuche oder Werkzeugaufrufe.',
        steps: {
          question: {
            title: 'Deine Frage',
            description: 'Eine Nachricht und ihre Unterhaltung.',
          },
          response: {
            title: 'Vorgefertigte Antwort',
            description: 'Keine Suche. Keine Werkzeuge. Kein Modell.',
          },
          inspect: {
            title: 'Ablauf prüfen',
            description: 'Derselbe Aktivitätsverlauf, von Anfang bis Ende.',
          },
        },
        notice:
          'Die Antworten sind vorgefertigte Beispiele. Nutze Dokumente, um mit deinem eigenen Text zu arbeiten.',
      },
      documents: {
        heading: 'Kontext macht\nden Unterschied.',
        description: 'Verfolge eine Frage bis zu ihrer Quelle zurück.',
        steps: {
          question: {
            title: 'Deine Frage',
            description: 'Beginne mit etwas, das du wissen möchtest.',
          },
          context: {
            title: 'Kontext finden',
            description: 'Finde passende Wörter in deinen indexierten Abschnitten.',
          },
          evidence: {
            title: 'Belege anzeigen',
            description: 'Lies eine Demo-Antwort mit echten Quellen.',
          },
        },
        notice:
          'Die Suche verwendet Stichwortabgleich statt Vektorähnlichkeit. Jede Quelle öffnet einen echten Abschnitt.',
      },
      tools: {
        heading: 'Ein wenig Hilfe\nvon deinen Werkzeugen.',
        description: 'Sieh, was der Assistent anfordert. Du entscheidest, was ausgeführt wird.',
        steps: {
          request: {
            title: 'Werkzeug anfordern',
            description: 'Ein regelbasierter Ersatz für die Modellauswahl.',
          },
          approve: {
            title: 'Du bestätigst',
            description: 'Prüfe die Argumente vor der Ausführung.',
          },
          result: {
            title: 'Ergebnis verwenden',
            description: 'Ein lokales Ergebnis wird zum Antwortkontext.',
          },
        },
        notice:
          'MCP wird simuliert. Alle vom Chat gestarteten Aufrufe benötigen deine Zustimmung. Es gibt keinen Netzwerkverkehr.',
      },
    },
  },
  composer: {
    label: 'Nachricht verfassen',
    messageLabel: 'Deine Nachricht',
    send: 'Senden',
    keyboardHint: '↵ SENDEN / UMSCHALT + ↵ NEUE ZEILE',
    disclaimer: {
      model: 'Simulierte KI. Echte Neugier. Es ist kein Modell verbunden.',
      privacy: 'LOKAL / PRIVAT',
    },
    placeholders: {
      plain: 'Unterhaltung beginnen…',
      documents: 'Stelle eine Frage zu deinem Wissen…',
      tools: 'Lass deine Werkzeuge etwas finden…',
    },
  },
  modeSelector: {
    label: 'Unterhaltungsmodus',
    modes: {
      plain: 'Einfacher Chat',
      documents: 'Dokumente',
      tools: 'Werkzeuge',
    },
  },
  messages: {
    sectionLabel: 'Unterhaltungsnachrichten',
    message: {
      assistantAuthorLabel: 'AI LAB',
      userAuthorLabel: 'DU',
      demoLabel: 'DEMO',
      sourcesLabel: 'Nachrichtenquellen',
      sourceReference: 'Abschnitt {order}',
      statuses: {
        pending: 'Demo-Antwort wird vorbereitet…',
        cancelled: 'Antwort abgebrochen.',
        failed: 'Antwort fehlgeschlagen. Versuche es erneut.',
        rejected:
          'Die Antwort konnte nicht bereitgestellt werden. Überarbeite deine Nachricht und versuche es erneut.',
      },
    },
    welcome: {
      heading: {
        primary: 'Besser fragen.',
        emphasis: 'Tiefer gehen.',
      },
      figureLabel: 'ABB. 01 / DER RAUM DAZWISCHEN',
      description: {
        introduction: 'Raum für große Fragen.',
        capabilities: 'Verbinde dein Wissen. Erkunde deine Werkzeuge.',
        conclusion: 'Verstehe, was dazwischen geschieht.',
      },
    },
  },
  suggestions: {
    label: 'Beispielfragen',
    plain: {
      rag: 'Was ist RAG, einfach erklärt?',
      mcp: 'Wie funktionieren MCP-Tools?',
      architecture: 'Was gehört in Vue und was in Symfony?',
    },
    documents: {
      ragWorkflow: 'Wie verwandelt RAG Dokumente in Antworten?',
      mcpDifference: 'Was ist der Unterschied zwischen MCP und RAG?',
      migration: 'Wie migriere ich diese App zu Vue und Symfony?',
    },
    tools: {
      listDocuments: 'Liste alle Dokumente in meiner Bibliothek auf.',
      searchOverlap: 'Durchsuche meine Notizen nach Chunk-Überlappung.',
      readMcp: 'Lies doc_mcp.',
    },
  },
}
