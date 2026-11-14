<script setup lang="ts">
import { version as appVersion } from '../../../../package.json'

import { useFooterTranslations } from '@/features/footer/use-footer-translations'
import { useWorkspaceStore } from '@/stores/workspace'

defineOptions({ name: 'AppFooter' })

const translations = useFooterTranslations()
const workspace = useWorkspaceStore()
</script>

<template>
  <footer class="footer">
    <div class="footer__group">
      <span>{{ translations.demo }}</span>
      <span class="footer__detail">{{ translations.tagline }}</span>
    </div>
    <div class="footer__group">
      <span
        class="footer__storage"
        role="status"
        :title="workspace.storage.warning || translations.storageHint"
      >
        <span class="footer__dot" aria-hidden="true"></span>
        {{ workspace.storage.status === 'saved' ? translations.saved : translations.session }}
      </span>
      <span class="footer__detail">AI LAB / V{{ appVersion }}</span>
    </div>
  </footer>
</template>

<style scoped lang="scss" src="./Footer.scss"></style>
