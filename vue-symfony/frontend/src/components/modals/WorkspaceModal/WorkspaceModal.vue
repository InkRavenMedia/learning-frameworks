<script setup lang="ts">
import { ArrowRight, X } from '@lucide/vue'
import { ref, watchEffect } from 'vue'

import WorkspaceModalBody from './components/WorkspaceModalBody/WorkspaceModalBody.vue'
import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import { ButtonVariant } from '@/components/generic/BaseButton/button-config'
import { useWorkspaceModalTranslations } from '@/features/workspace/use-workspace-modal-translations'
import { MODAL_EVENTS } from '@/stores/modals'

const props = defineProps<{
  open: boolean
}>()

defineEmits([MODAL_EVENTS.close])

const dialog = ref<HTMLDialogElement | null>(null)
const translations = useWorkspaceModalTranslations()

watchEffect(
  () => {
    const element = dialog.value

    if (!element) return

    if (props.open && !element.open) element.showModal()
    else if (!props.open && element.open) element.close()
  },
  { flush: 'post' },
)
</script>

<template>
  <Teleport to="body">
    <dialog
      ref="dialog"
      class="workspace-modal"
      aria-labelledby="workspace-dialog-title"
      @close="$emit(MODAL_EVENTS.close)"
    >
      <header class="workspace-modal__heading">
        <div>
          <p class="workspace-modal__eyebrow">
            {{ translations.eyebrow }}
          </p>
          <h2 id="workspace-dialog-title">
            {{ translations.title }}
          </h2>
        </div>

        <BaseButton
          :variant="ButtonVariant.Icon"
          :aria-label="translations.close"
          :action="() => $emit(MODAL_EVENTS.close)"
        >
          <X aria-hidden="true" />
        </BaseButton>
      </header>

      <WorkspaceModalBody />

      <footer class="workspace-modal__footer">
        <span>{{ translations.footer }}</span>
        <BaseButton
          class="workspace-modal__footer-button"
          :variant="ButtonVariant.Primary"
          :action="() => $emit(MODAL_EVENTS.close)"
        >
          {{ translations.done }}
          <ArrowRight :size="15" aria-hidden="true" />
        </BaseButton>
      </footer>
    </dialog>
  </Teleport>
</template>

<style scoped lang="scss" src="./WorkspaceModal.scss"></style>
