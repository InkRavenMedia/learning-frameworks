<script setup lang="ts">
import { ArrowRight, X } from '@lucide/vue'
import { ref, watchEffect } from 'vue'

import WorkspaceModalBody from './components/WorkspaceModalBody/WorkspaceModalBody.vue'
import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import { ButtonVariant } from '@/features/generic/button-config'
import { WORKSPACE_TRANSLATION } from '@/features/workspace/workspace-config'
import { useTranslations } from '@/i18n/use-translations'
import { MODAL_EVENTS } from '@/stores/modals'

const props = defineProps<{
  open: boolean
}>()

defineEmits([MODAL_EVENTS.close])

const dialog = ref<HTMLDialogElement | null>(null)
const { translate } = useTranslations()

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
            {{ translate(WORKSPACE_TRANSLATION.eyebrow) }}
          </p>
          <h2 id="workspace-dialog-title">
            {{ translate(WORKSPACE_TRANSLATION.title) }}
          </h2>
        </div>

        <BaseButton
          :variant="ButtonVariant.Icon"
          :aria-label="translate(WORKSPACE_TRANSLATION.close)"
          :action="() => $emit(MODAL_EVENTS.close)"
        >
          <X aria-hidden="true" />
        </BaseButton>
      </header>

      <WorkspaceModalBody />

      <footer class="workspace-modal__footer">
        <span>{{ translate(WORKSPACE_TRANSLATION.footer) }}</span>
        <BaseButton
          class="workspace-modal__footer-button"
          :variant="ButtonVariant.Primary"
          :action="() => $emit(MODAL_EVENTS.close)"
        >
          {{ translate(WORKSPACE_TRANSLATION.done) }}
          <ArrowRight :size="15" aria-hidden="true" />
        </BaseButton>
      </footer>
    </dialog>
  </Teleport>
</template>

<style scoped lang="scss" src="./WorkspaceModal.scss"></style>
