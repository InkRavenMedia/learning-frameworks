<script setup lang="ts">
import { SlidersHorizontal } from '@lucide/vue'

import { HEADER_TRANSLATION } from '@/features/header/header-config'
import { useTranslations } from '@/i18n/use-translations'

defineEmits<{
  open: []
}>()

const { translate } = useTranslations()
</script>

<template>
  <button
    type="button"
    class="header-workspace-trigger"
    :aria-label="translate(HEADER_TRANSLATION.workspaceSettings)"
    :title="translate(HEADER_TRANSLATION.workspaceSettings)"
    @click="$emit('open')"
  >
    <SlidersHorizontal class="header-workspace-trigger__icon" aria-hidden="true" />
  </button>
</template>

<style scoped lang="scss" src="./HeaderWorkspaceTrigger.scss"></style>
