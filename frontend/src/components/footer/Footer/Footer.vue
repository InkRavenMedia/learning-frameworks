<script setup lang="ts">
import { version as appVersion } from '../../../../package.json'

import { FOOTER_TRANSLATION } from '@/features/footer/footer-config'
import { useTranslations } from '@/i18n/use-translations'
import { useWorkspaceStore } from '@/stores/workspace'

defineOptions({ name: 'AppFooter' })

const { translate } = useTranslations()
const workspace = useWorkspaceStore()
</script>

<template>
  <footer class="footer">
    <div class="footer__group">
      <span>{{ translate(FOOTER_TRANSLATION.demo) }}</span>
      <span class="footer__detail">{{ translate(FOOTER_TRANSLATION.tagline) }}</span>
    </div>
    <div class="footer__group">
      <span
        class="footer__storage"
        role="status"
        :title="workspace.storage.warning || translate(FOOTER_TRANSLATION.storageHint)"
      >
        <span class="footer__dot" aria-hidden="true"></span>
        {{
          translate(
            workspace.storage.status === 'saved'
              ? FOOTER_TRANSLATION.saved
              : FOOTER_TRANSLATION.session,
          )
        }}
      </span>
      <span class="footer__detail">AI LAB / V{{ appVersion }}</span>
    </div>
  </footer>
</template>

<style scoped lang="scss" src="./Footer.scss"></style>
