<script setup lang="ts">
import { ArrowRight, Download, RefreshCw, Upload, X } from '@lucide/vue'
import { ref, watch, watchEffect } from 'vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import { ButtonVariant } from '@/features/generic/button-config'
import { useWorkspaceControls } from '@/features/workspace/use-workspace-controls'
import { WORKSPACE_TRANSLATION } from '@/features/workspace/workspace-config'
import { useTranslations } from '@/i18n/use-translations'
import { MODAL_EVENTS } from '@/stores/modals'

const props = defineProps<{
  open: boolean
}>()

defineEmits([MODAL_EVENTS.close])

const dialog = ref<HTMLDialogElement | null>(null)
const { translate } = useTranslations()
const {
  workspace,
  confirmation,
  busy,
  error,
  feedback,
  slow,
  noResults,
  failNext,
  exportWorkspace,
  prepareImport,
  requestReset,
  cancelReplacement,
  confirmReplacement,
} = useWorkspaceControls()

const importInput = ref<HTMLInputElement | null>(null)
const confirmationButton = ref<InstanceType<typeof BaseButton> | null>(null)

watch(confirmationButton, (button) => button?.focus(), { flush: 'post' })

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

      <div class="workspace-modal__body">
        <section class="workspace-modal__section">
          <h3>
            {{
              translate(
                workspace.storage.status === 'saved'
                  ? WORKSPACE_TRANSLATION.savedHeading
                  : WORKSPACE_TRANSLATION.sessionHeading,
              )
            }}
          </h3>
          <p>{{ translate(WORKSPACE_TRANSLATION.description) }}</p>
          <p v-if="workspace.storage.warning" class="workspace-modal__notice" role="status">
            {{ workspace.storage.warning }}
          </p>
          <div class="workspace-modal__actions">
            <BaseButton
              :variant="ButtonVariant.Primary"
              :disabled="busy || !!confirmation"
              :action="exportWorkspace"
            >
              <Download :size="15" aria-hidden="true" />
              {{ translate(WORKSPACE_TRANSLATION.export) }}
            </BaseButton>
            <BaseButton
              :variant="ButtonVariant.Secondary"
              :disabled="busy || !!confirmation"
              :action="() => importInput?.click()"
            >
              <Upload :size="15" aria-hidden="true" />
              {{ translate(WORKSPACE_TRANSLATION.import) }}
            </BaseButton>
            <input
              ref="importInput"
              type="file"
              accept=".json,application/json"
              hidden
              @change="prepareImport"
            />
          </div>
          <p class="workspace-modal__storage-notice">
            {{ translate(WORKSPACE_TRANSLATION.backupNotice) }}
          </p>
        </section>

        <section class="workspace-modal__section">
          <h3>{{ translate(WORKSPACE_TRANSLATION.demoHeading) }}</h3>
          <p>{{ translate(WORKSPACE_TRANSLATION.demoDescription) }}</p>
          <div class="workspace-modal__controls">
            <label class="workspace-modal__toggle">
              <input v-model="slow" type="checkbox" />
              <span>{{ translate(WORKSPACE_TRANSLATION.slow) }}</span>
            </label>
            <label class="workspace-modal__toggle">
              <input v-model="noResults" type="checkbox" />
              <span>{{ translate(WORKSPACE_TRANSLATION.noResults) }}</span>
            </label>
            <div class="workspace-modal__field">
              <label for="workspace-failure">{{ translate(WORKSPACE_TRANSLATION.failNext) }}</label>
              <select id="workspace-failure" v-model="failNext">
                <option value="">{{ translate(WORKSPACE_TRANSLATION.failureNone) }}</option>
                <option value="ingestion">
                  {{ translate(WORKSPACE_TRANSLATION.failureIngestion) }}
                </option>
                <option value="chat">
                  {{ translate(WORKSPACE_TRANSLATION.failureChat) }}
                </option>
                <option value="tool">
                  {{ translate(WORKSPACE_TRANSLATION.failureTool) }}
                </option>
              </select>
              <span class="workspace-modal__field-help">{{
                translate(WORKSPACE_TRANSLATION.failureHelp)
              }}</span>
            </div>
          </div>
        </section>

        <section class="workspace-modal__section">
          <h3>{{ translate(WORKSPACE_TRANSLATION.resetHeading) }}</h3>
          <p>{{ translate(WORKSPACE_TRANSLATION.resetDescription) }}</p>
          <div class="workspace-modal__actions">
            <BaseButton
              :variant="ButtonVariant.Secondary"
              :disabled="busy || !!confirmation"
              :action="requestReset"
            >
              <RefreshCw :size="15" aria-hidden="true" />
              {{ translate(WORKSPACE_TRANSLATION.reset) }}
            </BaseButton>
          </div>
        </section>

        <section v-if="confirmation" class="workspace-modal__confirmation" role="alert">
          <h3>
            {{
              translate(
                confirmation === 'restore'
                  ? WORKSPACE_TRANSLATION.restoreHeading
                  : WORKSPACE_TRANSLATION.resetConfirmHeading,
              )
            }}
          </h3>
          <p>{{ translate(WORKSPACE_TRANSLATION.replaceWarning) }}</p>
          <div class="workspace-modal__actions">
            <BaseButton
              ref="confirmationButton"
              :variant="ButtonVariant.Danger"
              :disabled="busy"
              :action="confirmReplacement"
            >
              {{
                translate(
                  confirmation === 'restore'
                    ? WORKSPACE_TRANSLATION.restore
                    : WORKSPACE_TRANSLATION.reset,
                )
              }}
            </BaseButton>
            <BaseButton
              :variant="ButtonVariant.Secondary"
              :disabled="busy"
              :action="cancelReplacement"
            >
              {{ translate(WORKSPACE_TRANSLATION.cancel) }}
            </BaseButton>
          </div>
        </section>
        <p v-if="error" class="workspace-modal__error" role="alert">{{ error }}</p>
        <p v-if="feedback" class="workspace-modal__notice" role="status">{{ feedback }}</p>
      </div>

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
