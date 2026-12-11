import { browser } from '$app/env';
import { readable } from 'svelte/store';

export const WORKSPACE_STORAGE_STATUS = {
	Saved: 'saved',
	Session: 'session',
	Unavailable: 'unavailable'
} as const;

type WorkspaceStorageStatus = (typeof WORKSPACE_STORAGE_STATUS)[keyof typeof WORKSPACE_STORAGE_STATUS];

const storageKey = 'ai-lab.svelte.workspace.v1';
const initialWorkspace = {
	schemaVersion: 1,
	conversations: [],
	documents: [],
	chunks: [],
	runs: []
};

let initialized = false;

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

export const workspaceStorageStatus = readable<WorkspaceStorageStatus>(
	WORKSPACE_STORAGE_STATUS.Session,
	(set) => {
		if (!browser) return;

		function handleStorage(event: StorageEvent) {
			if (event.key === storageKey || event.key === null) {
				set(readStorageStatus(false));
			}
		}

		const createIfMissing = !initialized;
		initialized = true;
		set(readStorageStatus(createIfMissing));

		window.addEventListener('storage', handleStorage);
		return () => window.removeEventListener('storage', handleStorage);
	}
);
