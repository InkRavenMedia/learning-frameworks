<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { computed } from 'vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import type { ActivityRunRow } from '@/features/activity/activity-history'
import { useWorkspaceRunTranslations } from '@/features/workspace/use-workspace-run-translations'
import { useTranslations } from '@/i18n/use-translations'

defineProps<{ rows: ActivityRunRow[] }>()
const emit = defineEmits<{ inspect: [id: string] }>()
const translations = useWorkspaceRunTranslations()
const { locale } = useTranslations()
const timeFormat = computed(() => new Intl.DateTimeFormat(locale.value, { timeStyle: 'medium' }))
const dateFormat = computed(
  () => new Intl.DateTimeFormat(locale.value, { month: 'short', day: 'numeric' }),
)

function shortId(id: string) {
  return (id.split('_').pop() || id).slice(0, 8)
}
</script>

<template>
  <div class="activity-run-list">
    <div class="activity-run-list__head" aria-hidden="true">
      <span>{{ translations.started }}</span>
      <span>{{ translations.operationHeading }}</span>
      <span>{{ translations.type }}</span>
      <span>{{ translations.outcome }}</span>
    </div>

    <ul role="list">
      <li v-for="run in rows" :key="run.id">
        <BaseButton class="activity-run-list__row" :action="() => emit('inspect', run.id)">
          <time :datetime="run.startedAt">
            {{ timeFormat.format(new Date(run.startedAt)) }}<br />
            {{ dateFormat.format(new Date(run.startedAt)) }}
          </time>
          <span class="activity-run-list__operation">
            {{ run.title }}
            <small>{{ translations.runMeta(shortId(run.id), run.eventCount) }}</small>
          </span>
          <span class="activity-run-list__type">{{ translations.operations[run.type] }}</span>
          <span class="activity-run-list__status" :data-status="run.status">{{
            translations.statuses[run.status]
          }}</span>
          <ArrowUpRight class="activity-run-list__arrow" aria-hidden="true" />
        </BaseButton>
      </li>
    </ul>
  </div>
</template>

<style scoped lang="scss" src="./ActivityRunList.scss"></style>
