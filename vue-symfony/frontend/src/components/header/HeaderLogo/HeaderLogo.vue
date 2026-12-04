<script setup lang="ts">
import { RouterLink } from 'vue-router'

import { displayName } from '@/package.json'
import headerLogo from '@/assets/images/header-logo.svg'
import { ROUTE_NAME } from '@/router/route-names'

import { useHeaderLogoTranslations } from './header-logo.functions'
import styles from './HeaderLogo.module.scss'

const translations = useHeaderLogoTranslations()
const [brandPrefix, ...brandWords] = displayName.split(' ')
const brandSuffix = brandWords.join(' ')
</script>

<template>
  <RouterLink
    :to="{ name: ROUTE_NAME.chat }"
    :class="styles.header_logo"
    :aria-label="translations.home"
  >
    <span :class="styles.header_logo__symbol" aria-hidden="true">
      <img :src="headerLogo" alt="" />
    </span>

    <span :class="styles.header_logo__word">
      <span>{{ brandPrefix }}</span>
      <template v-if="brandSuffix">
        <span :class="styles.header_logo__slash">/</span>
        <span>{{ brandSuffix }}</span>
      </template>
    </span>
  </RouterLink>
</template>
