<script setup lang="ts">
import { SlidersHorizontal } from '@lucide/vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import { HEADER_EVENTS } from '@/features/header/header-config'

defineProps<{ label: string }>()
defineEmits([HEADER_EVENTS.openWorkspaceSettings])
</script>

<template>
  <BaseButton
    class="header-workspace-trigger"
    :aria-label="label"
    :title="label"
    :action="() => $emit(HEADER_EVENTS.openWorkspaceSettings)"
  >
    <SlidersHorizontal class="header-workspace-trigger__icon" aria-hidden="true" />
  </BaseButton>
</template>

<style scoped lang="scss" src="./HeaderWorkspaceTrigger.scss"></style>
