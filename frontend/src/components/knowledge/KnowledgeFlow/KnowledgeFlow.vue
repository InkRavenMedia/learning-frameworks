<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'

import { useKnowledgeLibraryTranslations } from '@/features/knowledge/use-knowledge-library-translations'

const translations = useKnowledgeLibraryTranslations()
const steps = [
  { title: 'bring', note: 'bringNote' },
  { title: 'split', note: 'splitNote' },
  { title: 'find', note: 'findNote' },
] as const
</script>

<template>
  <aside class="knowledge-flow">
    <p class="knowledge-flow__eyebrow">
      {{ translations.text('path') }}
      <ArrowUpRight aria-hidden="true" />
    </p>
    <h2>{{ translations.text('contextFirst') }}<br />{{ translations.text('contextSecond') }}</h2>
    <ol class="knowledge-flow__steps" role="list">
      <li v-for="(step, index) in steps" :key="step.title">
        <span class="knowledge-flow__number" aria-hidden="true">{{ index + 1 }}</span>
        <div>
          <strong>{{ translations.text(step.title) }}</strong>
          <p>{{ translations.text(step.note) }}</p>
        </div>
      </li>
    </ol>
    <p class="knowledge-flow__footnote">{{ translations.text('demoNote') }}</p>
  </aside>
</template>

<style scoped lang="scss" src="./KnowledgeFlow.scss"></style>
