<script setup lang="ts">
import { computed, ref } from 'vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import BaseDialog from '@/components/generic/BaseDialog/BaseDialog.vue'
import { ButtonVariant } from '@/components/generic/BaseButton/button-config'
import { useWorkspaceRunTranslations } from '@/features/workspace/use-workspace-run-translations'
import type { WorkspaceRun } from '@/features/workspace/workspace-types'
import { useTranslations } from '@/i18n/use-translations'
import { useWorkspaceStore } from '@/stores/workspace'

const props = defineProps<{ title: string; run: WorkspaceRun }>()
const emit = defineEmits<{ close: [] }>()
const translations = useWorkspaceRunTranslations()
const { locale } = useTranslations()
const workspace = useWorkspaceStore()
const exportFailed = ref(false)
const timeFormat = computed(() => new Intl.DateTimeFormat(locale.value, { timeStyle: 'medium' }))
const elapsed = computed(() => {
  const { startedAt, endedAt } = props.run
  if (!endedAt) return ''
  return new Intl.NumberFormat(locale.value, { maximumFractionDigits: 2 }).format(
    (Date.parse(endedAt) - Date.parse(startedAt)) / 1000,
  )
})

function exportRun() {
  exportFailed.value = !workspace.exportRun(props.run.id)
}
</script>

<template>
  <BaseDialog :title="title" :close-label="translations.close" wide @close="emit('close')">
    <div class="workspace-run-dialog">
      <p>
        <template v-if="title !== run.title"
          ><strong>{{ run.title }}</strong> ·
        </template>
        {{ translations.statuses[run.status] }} ·
        {{ timeFormat.format(new Date(run.startedAt)) }}
        <span v-if="elapsed"> · {{ translations.elapsed(elapsed) }}</span>
      </p>
      <ol v-if="run.events.length" class="workspace-run-dialog__events">
        <li v-for="(event, index) in run.events" :key="index">
          {{ event.label }}
          <small>{{ timeFormat.format(new Date(event.at)) }}</small>
          <details v-if="event.data !== null">
            <summary>{{ translations.data }}</summary>
            <pre tabindex="0">{{ JSON.stringify(event.data, null, 2) }}</pre>
          </details>
        </li>
      </ol>
      <p v-else>{{ translations.noEvents }}</p>
      <details>
        <summary>{{ translations.input }}</summary>
        <pre tabindex="0">{{ JSON.stringify(run.input, null, 2) }}</pre>
      </details>
      <details>
        <summary>{{ translations.output }}</summary>
        <pre tabindex="0">{{ JSON.stringify(run.output, null, 2) }}</pre>
      </details>
      <p v-if="run.error" role="alert">{{ run.error }}</p>
      <p>{{ translations.exportNote }}</p>
      <p v-if="exportFailed" role="alert">{{ translations.exportFailed }}</p>
      <BaseButton :variant="ButtonVariant.Secondary" :action="exportRun">
        {{ translations.exportRun }}
      </BaseButton>
    </div>
  </BaseDialog>
</template>

<style scoped lang="scss" src="./WorkspaceRunDialog.scss"></style>
