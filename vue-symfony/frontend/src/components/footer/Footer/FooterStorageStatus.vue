<script setup lang="ts">
import { WORKSPACE_STORAGE_STATUS } from '@/features/workspace/workspace-config'
import { useWorkspaceStore } from '@/stores/workspace'

import { useFooterStorageTranslations } from './footer.functions'
import styles from './Footer.module.scss'

const translations = useFooterStorageTranslations()
const workspace = useWorkspaceStore()
</script>

<template>
  <span
    :class="styles.footer__storage"
    role="status"
    :title="workspace.storage.warning || translations.storageHint"
  >
    <span :class="styles.footer__dot" aria-hidden="true"></span>
    {{
      workspace.storage.status === WORKSPACE_STORAGE_STATUS.Saved
        ? translations.saved
        : translations.session
    }}
  </span>
</template>
