<script setup lang="ts">
import { SlidersHorizontal } from '@lucide/vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import { HEADER_EVENTS } from '@/features/header/header-config'

import styles from './HeaderWorkspaceTrigger.module.scss'

defineProps<{ label: string }>()
defineEmits([HEADER_EVENTS.openWorkspaceSettings])
</script>

<template>
  <BaseButton
    :class="styles.header_workspace_trigger"
    :aria-label="label"
    :title="label"
    :action="() => $emit(HEADER_EVENTS.openWorkspaceSettings)"
  >
    <SlidersHorizontal :class="styles.header_workspace_trigger__icon" aria-hidden="true" />
  </BaseButton>
</template>
