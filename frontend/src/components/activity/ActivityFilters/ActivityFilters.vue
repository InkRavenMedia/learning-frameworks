<script setup lang="ts">
import {
  ACTIVITY_OPERATIONS,
  ACTIVITY_OUTCOMES,
  type ActivityOperationFilter,
  type ActivityOutcomeFilter,
} from '@/features/activity/activity-history'
import { useWorkspaceRunTranslations } from '@/features/workspace/use-workspace-run-translations'

const selectedOperation = defineModel<ActivityOperationFilter>('operation', { required: true })
const selectedOutcome = defineModel<ActivityOutcomeFilter>('outcome', { required: true })
const translations = useWorkspaceRunTranslations()
</script>

<template>
  <div class="activity-filters">
    <select v-model="selectedOperation" :aria-label="translations.filterOperation">
      <option value="all">{{ translations.allOperations }}</option>
      <option v-for="type in ACTIVITY_OPERATIONS" :key="type" :value="type">
        {{ translations.operations[type] }}
      </option>
    </select>

    <select v-model="selectedOutcome" :aria-label="translations.filterStatus">
      <option value="all">{{ translations.allStatuses }}</option>
      <option v-for="outcome in ACTIVITY_OUTCOMES" :key="outcome" :value="outcome">
        {{ translations.statuses[outcome] }}
      </option>
    </select>
  </div>
</template>

<style scoped lang="scss" src="./ActivityFilters.scss"></style>
