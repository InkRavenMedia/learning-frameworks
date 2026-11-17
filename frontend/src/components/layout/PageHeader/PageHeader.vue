<script setup lang="ts">
import { Plus } from '@lucide/vue'
import { computed } from 'vue'

import { usePageSectionLabel } from '@/features/layout/use-page-section-label'

import { PageHeaderVariant } from './page-header-variant'

const props = withDefaults(
  defineProps<{
    title: string
    secondLine?: string
    description?: string
    variant?: PageHeaderVariant
  }>(),
  { variant: PageHeaderVariant.Standard },
)

const isCompact = computed(() => props.variant === PageHeaderVariant.Compact)
const sectionLabel = usePageSectionLabel()
</script>

<template>
  <header class="page-header" :class="{ 'page-header--compact': isCompact }">
    <div>
      <p v-if="!isCompact && sectionLabel" class="page-header__breadcrumb">
        <Plus aria-hidden="true" />
        {{ sectionLabel }}
      </p>

      <h1 :class="isCompact ? 'page-header__breadcrumb' : 'page-header__title'">
        <template v-if="isCompact">
          <Plus aria-hidden="true" />
          {{ sectionLabel ?? title }}
        </template>
        <template v-else>{{ title }}<br v-if="secondLine" />{{ secondLine }}</template>
      </h1>

      <p v-if="description" class="page-header__description">{{ description }}</p>
    </div>

    <slot name="trailing" />
  </header>
</template>

<style scoped lang="scss" src="./PageHeader.scss"></style>
