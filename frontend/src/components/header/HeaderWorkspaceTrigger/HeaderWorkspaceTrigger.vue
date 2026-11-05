<script setup lang="ts">
import { SlidersHorizontal } from '@lucide/vue'

import { HEADER_EVENTS, HEADER_TRANSLATION } from '@/features/header/header-config'
import { useTranslations } from '@/i18n/use-translations'

defineEmits([HEADER_EVENTS.openWorkspaceSettings])

const { translate } = useTranslations()
</script>

<template>
  <button
    type="button"
    class="header-workspace-trigger"
    :aria-label="translate(HEADER_TRANSLATION.workspaceSettings)"
    :title="translate(HEADER_TRANSLATION.workspaceSettings)"
    @click="$emit(HEADER_EVENTS.openWorkspaceSettings)"
  >
    <SlidersHorizontal class="header-workspace-trigger__icon" aria-hidden="true" />
  </button>
</template>

<style scoped lang="scss" src="./HeaderWorkspaceTrigger.scss"></style>
