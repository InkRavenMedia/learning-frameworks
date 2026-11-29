<script setup lang="ts">
import { displayName, version } from '@/package.json'

import { WORKSPACE_STORAGE_STATUS } from '@/features/workspace/workspace-config'
import { useWorkspaceStore } from '@/stores/workspace'
import { useFooterTranslations } from './footer.functions'
import styles from './Footer.module.scss'

defineOptions({ name: 'AppFooter' })

const translations = useFooterTranslations()
const workspace = useWorkspaceStore()
const versionLabel = `${displayName.toUpperCase()} / V${version}`
</script>

<template>
  <footer :class="styles.footer">
    <div :class="styles.footer__group">
      <span>{{ translations.demo }}</span>
      <span :class="styles.footer__detail">{{ translations.tagline }}</span>
    </div>
    <div :class="styles.footer__group">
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
      <span :class="styles.footer__detail">{{ versionLabel }}</span>
    </div>
  </footer>
</template>
