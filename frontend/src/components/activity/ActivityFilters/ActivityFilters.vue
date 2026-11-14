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
const { text, operation, status } = useWorkspaceRunTranslations()
</script>

<template>
  <div class="activity-filters">
    <select v-model="selectedOperation" :aria-label="text('filterOperation')">
      <option value="all">{{ text('allOperations') }}</option>
      <option v-for="type in ACTIVITY_OPERATIONS" :key="type" :value="type">
        {{ operation(type) }}
      </option>
    </select>

    <select v-model="selectedOutcome" :aria-label="text('filterStatus')">
      <option value="all">{{ text('allStatuses') }}</option>
      <option v-for="outcome in ACTIVITY_OUTCOMES" :key="outcome" :value="outcome">
        {{ status(outcome) }}
      </option>
    </select>
  </div>
</template>

<style scoped lang="scss" src="./ActivityFilters.scss"></style>
