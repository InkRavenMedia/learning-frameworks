<script setup lang="ts">
import { Activity, ArrowUpRight, Download, Info, Plus } from '@lucide/vue'
import { computed, ref } from 'vue'

import ActivityFilters from '@/components/activity/ActivityFilters/ActivityFilters.vue'
import ActivityRunList from '@/components/activity/ActivityRunList/ActivityRunList.vue'
import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import BaseDialog from '@/components/generic/BaseDialog/BaseDialog.vue'
import WorkspaceRunDialog from '@/components/workspace/WorkspaceRunDialog/WorkspaceRunDialog.vue'
import {
  getActivityRunRows,
  type ActivityOperationFilter,
  type ActivityOutcomeFilter,
} from '@/features/activity/activity-history'
import { ButtonVariant } from '@/features/generic/button-config'
import { useWorkspaceRunTranslations } from '@/features/workspace/use-workspace-run-translations'
import { MAX_ACTIVITY_RUNS } from '@/features/workspace/workspace-config'
import { useWorkspaceStore } from '@/stores/workspace'

const workspace = useWorkspaceStore()
const { text } = useWorkspaceRunTranslations()

const operation = ref<ActivityOperationFilter>('all')
const outcome = ref<ActivityOutcomeFilter>('all')
const rows = computed(() =>
  getActivityRunRows(workspace.state.runs, operation.value, outcome.value),
)
const hasRuns = computed(() => workspace.state.runs.length > 0)

const selectedId = ref<string>()
const selectedRun = computed(() => {
  const run = workspace.state.runs.find(({ id }) => id === selectedId.value)
  return run && { ...run, events: [...run.events] }
})

const exportOpen = ref(false)
const exportFailed = ref(false)

function clearFilters() {
  operation.value = 'all'
  outcome.value = 'all'
}

function openExport() {
  exportFailed.value = false
  exportOpen.value = true
}

function exportActivity() {
  exportFailed.value = !workspace.exportActivity()
  if (!exportFailed.value) exportOpen.value = false
}
</script>

<template>
  <section class="activity-view">
    <header class="activity-view__heading">
      <div>
        <p class="activity-view__eyebrow">
          <Plus aria-hidden="true" />
          {{ text('eyebrow') }}
        </p>
        <h1>{{ text('headingFirst') }}<br />{{ text('headingSecond') }}</h1>
        <p class="activity-view__intro">{{ text('intro') }}</p>
      </div>
      <BaseButton :variant="ButtonVariant.Secondary" :disabled="!hasRuns" :action="openExport">
        {{ text('exportActivity') }}
        <Download class="activity-view__button-icon" aria-hidden="true" />
      </BaseButton>
    </header>

    <div class="activity-view__toolbar">
      <ActivityFilters v-model:operation="operation" v-model:outcome="outcome" />
      <p class="activity-view__count" role="status">
        {{ text('visible', { count: rows.length, limit: MAX_ACTIVITY_RUNS }) }}
      </p>
    </div>

    <ActivityRunList v-if="rows.length" :rows="rows" @inspect="selectedId = $event" />
    <div v-else class="activity-view__empty">
      <div>
        <Activity aria-hidden="true" />
        <h2>{{ text(hasRuns ? 'noMatches' : 'emptyTitle') }}</h2>
        <p>{{ text(hasRuns ? 'noMatchesDescription' : 'emptyDescription') }}</p>
        <BaseButton v-if="hasRuns" :variant="ButtonVariant.Primary" :action="clearFilters">
          {{ text('clearFilters') }}
        </BaseButton>
        <RouterLink v-else class="activity-view__start" :to="{ name: 'chat' }">
          {{ text('start') }}
          <ArrowUpRight class="activity-view__button-icon" aria-hidden="true" />
        </RouterLink>
      </div>
    </div>

    <p class="activity-view__notice">
      <Info aria-hidden="true" />
      {{ text('notice') }}
    </p>

    <WorkspaceRunDialog
      v-if="selectedRun"
      :title="selectedRun.title"
      :run="selectedRun"
      @close="selectedId = undefined"
    />
    <BaseDialog
      v-if="exportOpen"
      :title="text('exportTitle')"
      :close-label="text('cancel')"
      @close="exportOpen = false"
    >
      <p class="activity-view__export-description">{{ text('exportDescription') }}</p>
      <p v-if="exportFailed" class="activity-view__export-error" role="alert">
        {{ text('activityExportFailed') }}
      </p>
      <BaseButton :variant="ButtonVariant.Primary" :disabled="!hasRuns" :action="exportActivity">
        {{ text('exportRecords') }}
        <Download class="activity-view__button-icon" aria-hidden="true" />
      </BaseButton>
    </BaseDialog>
  </section>
</template>

<style scoped lang="scss" src="./ActivityView.scss"></style>
