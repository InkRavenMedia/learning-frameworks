<script setup lang="ts">
import { SlidersHorizontal } from '@lucide/vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import { HEADER_EVENTS } from '@/features/header/header-config'

import { useHeaderSettingsTranslations } from '../../header-settings.functions'
import styles from './HeaderWorkspaceTrigger.module.scss'

defineEmits([HEADER_EVENTS.openWorkspaceSettings])
const translations = useHeaderSettingsTranslations()
</script>

<template>
  <BaseButton
    :class="styles.header_workspace_trigger"
    :aria-label="translations.workspaceSettings"
    :title="translations.workspaceSettings"
    :action="() => $emit(HEADER_EVENTS.openWorkspaceSettings)"
  >
    <SlidersHorizontal :class="styles.header_workspace_trigger__icon" aria-hidden="true" />
  </BaseButton>
</template>
