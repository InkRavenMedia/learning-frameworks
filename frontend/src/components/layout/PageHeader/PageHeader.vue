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
      <component
        :is="isCompact ? 'h1' : 'p'"
        v-if="isCompact || sectionLabel"
        class="page-header__breadcrumb"
      >
        <Plus aria-hidden="true" />
        {{ sectionLabel ?? title }}
      </component>

      <h1 v-if="!isCompact" class="page-header__title">
        {{ title }}<br v-if="secondLine" />{{ secondLine }}
      </h1>

      <p v-if="description" class="page-header__description">{{ description }}</p>
    </div>

    <slot name="trailing" />
  </header>
</template>

<style scoped lang="scss" src="./PageHeader.scss"></style>
