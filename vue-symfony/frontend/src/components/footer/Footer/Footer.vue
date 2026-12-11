<script setup lang="ts">
import { displayName, version } from '@/package.json'

import { useFooterTranslations } from './footer.functions'
import styles from './Footer.module.scss'
import FooterStorageStatus from './FooterStorageStatus.vue'

defineOptions({ name: 'AppFooter' })

const translations = useFooterTranslations()
const versionLabel = `${displayName.toUpperCase()} / V${version}`
</script>

<template>
  <footer :class="styles.footer">
    <div :class="styles.footer__group">
      <span>{{ translations.modeLabel }} · {{ translations.localOnly }}</span>
      <span :class="styles.footer__detail">{{ translations.tagline }}</span>
    </div>
    <div :class="styles.footer__group">
      <FooterStorageStatus />
      <span :class="styles.footer__detail">{{ versionLabel }}</span>
    </div>
  </footer>
</template>
