import { afterNextRender, DestroyRef, inject, Injectable, signal } from '@angular/core';

export const WORKSPACE_STORAGE_STATUS = {
  Saved: 'saved',
  Session: 'session',
  Unavailable: 'unavailable',
} as const;

type WorkspaceStorageStatus =
  (typeof WORKSPACE_STORAGE_STATUS)[keyof typeof WORKSPACE_STORAGE_STATUS];

const storageKey = 'ai-lab.angular.workspace.v1';
const initialWorkspace = {
  schemaVersion: 1,
  conversations: [],
  documents: [],
  chunks: [],
  runs: [],
};

function isWorkspaceSnapshot(value: unknown): boolean {
  return (
    typeof value === 'object' &&
    value !== null &&
    'schemaVersion' in value &&
    value.schemaVersion === initialWorkspace.schemaVersion &&
    'conversations' in value &&
    Array.isArray(value.conversations) &&
    'documents' in value &&
    Array.isArray(value.documents) &&
    'chunks' in value &&
    Array.isArray(value.chunks) &&
    'runs' in value &&
    Array.isArray(value.runs)
  );
}

function readStorageStatus(createIfMissing: boolean): WorkspaceStorageStatus {
  try {
    const savedWorkspace = window.localStorage.getItem(storageKey);
    if (savedWorkspace === null) {
      if (!createIfMissing) return WORKSPACE_STORAGE_STATUS.Session;

      window.localStorage.setItem(storageKey, JSON.stringify(initialWorkspace));
      return WORKSPACE_STORAGE_STATUS.Saved;
    }

    return isWorkspaceSnapshot(JSON.parse(savedWorkspace))
      ? WORKSPACE_STORAGE_STATUS.Saved
      : WORKSPACE_STORAGE_STATUS.Unavailable;
  } catch {
    return WORKSPACE_STORAGE_STATUS.Unavailable;
  }
}

@Injectable({ providedIn: 'root' })
export class WorkspaceStorage {
  private readonly storageStatus = signal<WorkspaceStorageStatus>(WORKSPACE_STORAGE_STATUS.Session);
  readonly status = this.storageStatus.asReadonly();

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender({
      write: () => {
        this.storageStatus.set(readStorageStatus(true));

        const handleStorage = (event: StorageEvent) => {
          if (event.key === storageKey || event.key === null) {
            this.storageStatus.set(readStorageStatus(false));
          }
        };

        window.addEventListener('storage', handleStorage);
        destroyRef.onDestroy(() => window.removeEventListener('storage', handleStorage));
      },
    });
  }
}
