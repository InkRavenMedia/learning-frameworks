<script setup lang="ts">
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import { ButtonVariant } from '@/components/generic/BaseButton/button-config'

import styles from './BaseDialog.module.scss'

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
      :class="[styles.base_dialog, wide && styles.base_dialog__wide]"
      :aria-label="title"
      @cancel.prevent="emit('close')"
    >
      <header :class="styles.base_dialog__heading">
        <h2>{{ title }}</h2>
        <BaseButton :variant="ButtonVariant.Secondary" :action="() => emit('close')">
          {{ closeLabel }}
        </BaseButton>
      </header>

      <slot />
    </dialog>
  </Teleport>
</template>
