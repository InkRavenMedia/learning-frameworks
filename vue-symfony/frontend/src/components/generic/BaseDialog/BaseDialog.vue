<script setup lang="ts">
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import { ButtonVariant } from '@/features/generic/button-config'

defineProps<{ title: string; closeLabel: string; id?: string; wide?: boolean }>()
const emit = defineEmits<{ close: [] }>()
const dialog = useTemplateRef<HTMLDialogElement>('dialog')

onMounted(() => dialog.value?.showModal())
onBeforeUnmount(() => dialog.value?.close())
</script>

<template>
  <Teleport to="body">
    <dialog
      :id="id"
      ref="dialog"
      class="base-dialog"
      :class="{ 'base-dialog--wide': wide }"
      :aria-label="title"
      @cancel.prevent="emit('close')"
    >
      <header class="base-dialog__heading">
        <h2>{{ title }}</h2>
        <BaseButton :variant="ButtonVariant.Secondary" :action="() => emit('close')">
          {{ closeLabel }}
        </BaseButton>
      </header>

      <slot />
    </dialog>
  </Teleport>
</template>

<style scoped lang="scss" src="./BaseDialog.scss"></style>
