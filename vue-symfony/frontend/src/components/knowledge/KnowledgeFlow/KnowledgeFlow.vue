<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'

import { useKnowledgeLibraryTranslations } from '@/features/knowledge/use-knowledge-library-translations'

const translations = useKnowledgeLibraryTranslations()
</script>

<template>
  <aside class="knowledge-flow">
    <p class="knowledge-flow__eyebrow">
      {{ translations.path }}
      <ArrowUpRight aria-hidden="true" />
    </p>
    <h2>{{ translations.contextFirst }}<br />{{ translations.contextSecond }}</h2>
    <ol class="knowledge-flow__steps" role="list">
      <li v-for="(step, index) in translations.steps" :key="step.id">
        <span class="knowledge-flow__number" aria-hidden="true">{{ index + 1 }}</span>
        <div>
          <strong>{{ step.title }}</strong>
          <p>{{ step.note }}</p>
        </div>
      </li>
    </ol>
    <p class="knowledge-flow__footnote">{{ translations.demoNote }}</p>
  </aside>
</template>

<style scoped lang="scss" src="./KnowledgeFlow.scss"></style>
