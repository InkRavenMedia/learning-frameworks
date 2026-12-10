import { useEffect } from "react";
import { create } from "zustand";

export const WORKSPACE_STORAGE_STATUS = {
  Saved: "saved",
  Session: "session",
  Unavailable: "unavailable",
} as const;

type WorkspaceStorageStatus =
  (typeof WORKSPACE_STORAGE_STATUS)[keyof typeof WORKSPACE_STORAGE_STATUS];

const storageKey = "ai-lab.next.workspace.v1";
const initialWorkspace = {
  schemaVersion: 1,
  conversations: [],
  documents: [],
  chunks: [],
  runs: [],
};

function isWorkspaceSnapshot(value: unknown): boolean {
  return (
    typeof value === "object" &&
    value !== null &&
    "schemaVersion" in value &&
    value.schemaVersion === initialWorkspace.schemaVersion &&
    "conversations" in value &&
    Array.isArray(value.conversations) &&
    "documents" in value &&
    Array.isArray(value.documents) &&
    "chunks" in value &&
    Array.isArray(value.chunks) &&
    "runs" in value &&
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

type WorkspaceStore = {
  storageStatus: WorkspaceStorageStatus;
  connectStorage: () => () => void;
};

const useWorkspaceStore = create<WorkspaceStore>((set) => {
  let initialized = false;
  let storageConsumers = 0;

  function updateStorageStatus(createIfMissing: boolean) {
    const storageStatus = readStorageStatus(createIfMissing);
    set((state) => (state.storageStatus === storageStatus ? state : { storageStatus }));
  }

  function handleStorage(event: StorageEvent) {
    if (event.key === storageKey || event.key === null) {
      updateStorageStatus(false);
    }
  }

  function connectStorage() {
    storageConsumers += 1;

    if (storageConsumers === 1) {
      window.addEventListener("storage", handleStorage);
      const createIfMissing = !initialized;
      initialized = true;
      updateStorageStatus(createIfMissing);
    }

    return () => {
      storageConsumers -= 1;
      if (storageConsumers === 0) window.removeEventListener("storage", handleStorage);
    };
  }

  return {
    storageStatus: WORKSPACE_STORAGE_STATUS.Session,
    connectStorage,
  };
});

export function useWorkspaceStorageStatus() {
  const storageStatus = useWorkspaceStore((state) => state.storageStatus);
  const connectStorage = useWorkspaceStore((state) => state.connectStorage);

  useEffect(connectStorage, [connectStorage]);

  return storageStatus;
}
