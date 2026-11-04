<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { toRef } from 'vue'

import { useChatContextOverviewTranslations } from '@/features/chat/composables/translations/use-chat-context-overview-translations'

import type { ChatMode } from '@/types/chat'

const props = defineProps<{
  mode: ChatMode
}>()

const translations = useChatContextOverviewTranslations(toRef(props, 'mode'))
</script>

<template>
  <div class="chat-context-sidebar__overview">
    <div class="chat-context-sidebar__eyebrow">
      {{ translations.eyebrow }}
      <ArrowUpRight class="chat-context-sidebar__eyebrow-icon" aria-hidden="true" />
    </div>

    <h2 class="chat-context-sidebar__title">
      <template v-for="(line, index) in translations.headingLines" :key="index">
        {{ line }}<br />
      </template>
    </h2>

    <p class="chat-context-sidebar__description">
      {{ translations.description }}
    </p>

    <div class="chat-context-sidebar__flow">
      <div
        v-for="(step, index) in translations.steps"
        :key="step.id"
        class="chat-context-sidebar__step"
      >
        <span class="chat-context-sidebar__number"> 0{{ index + 1 }} </span>

        <div class="chat-context-sidebar__step-content">
          <strong>
            {{ step.title }}
          </strong>

          <p>
            {{ step.description }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss" src="./ChatContextOverview.scss"></style>
