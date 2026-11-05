<script setup lang="ts">
import { ArrowRight, Download, RefreshCw, Upload, X } from '@lucide/vue'
import { ref, watchEffect } from 'vue'

import { useTranslations } from '@/i18n/use-translations'
import { useWorkspaceControls } from '@/features/workspace/use-workspace-controls'
import { MODAL_EVENTS } from '@/stores/modals'

const props = defineProps<{
  open: boolean
}>()

defineEmits([MODAL_EVENTS.close])

const dialog = ref<HTMLDialogElement | null>(null)
const { translate } = useTranslations()
const {
  workspace,
  importInput,
  confirmationButton,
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
            {{ translate('header.workspaceDialog.eyebrow') }}
          </p>
          <h2 id="workspace-dialog-title">
            {{ translate('header.workspaceDialog.title') }}
          </h2>
        </div>

        <button
          type="button"
          class="workspace-modal__close"
          :aria-label="translate('header.workspaceDialog.close')"
          @click="$emit(MODAL_EVENTS.close)"
        >
          <X aria-hidden="true" />
        </button>
      </header>

      <div class="workspace-modal__body">
        <section class="workspace-modal__section">
          <h3>
            {{
              translate(
                workspace.storage.status === 'saved'
                  ? 'header.workspaceDialog.savedHeading'
                  : 'header.workspaceDialog.sessionHeading',
              )
            }}
          </h3>
          <p>{{ translate('header.workspaceDialog.description') }}</p>
          <p v-if="workspace.storage.warning" class="workspace-modal__notice" role="status">
            {{ workspace.storage.warning }}
          </p>
          <div class="workspace-modal__actions">
            <button
              type="button"
              class="workspace-modal__done"
              :disabled="busy || !!confirmation"
              @click="exportWorkspace"
            >
              <Download :size="15" aria-hidden="true" />
              {{ translate('header.workspaceDialog.export') }}
            </button>
            <button
              type="button"
              class="workspace-modal__secondary"
              :disabled="busy || !!confirmation"
              @click="importInput?.click()"
            >
              <Upload :size="15" aria-hidden="true" />
              {{ translate('header.workspaceDialog.import') }}
            </button>
            <input
              ref="importInput"
              type="file"
              accept=".json,application/json"
              hidden
              @change="prepareImport"
            />
          </div>
          <p class="workspace-modal__storage-notice">
            {{ translate('header.workspaceDialog.backupNotice') }}
          </p>
        </section>

        <section class="workspace-modal__section">
          <h3>{{ translate('header.workspaceDialog.demoHeading') }}</h3>
          <p>{{ translate('header.workspaceDialog.demoDescription') }}</p>
          <div class="workspace-modal__controls">
            <label class="workspace-modal__toggle">
              <input v-model="slow" type="checkbox" />
              <span>{{ translate('header.workspaceDialog.slow') }}</span>
            </label>
            <label class="workspace-modal__toggle">
              <input v-model="noResults" type="checkbox" />
              <span>{{ translate('header.workspaceDialog.noResults') }}</span>
            </label>
            <div class="workspace-modal__field">
              <label for="workspace-failure">{{
                translate('header.workspaceDialog.failNext')
              }}</label>
              <select id="workspace-failure" v-model="failNext">
                <option value="">{{ translate('header.workspaceDialog.failureNone') }}</option>
                <option value="ingestion">
                  {{ translate('header.workspaceDialog.failureIngestion') }}
                </option>
                <option value="chat">
                  {{ translate('header.workspaceDialog.failureChat') }}
                </option>
                <option value="tool">
                  {{ translate('header.workspaceDialog.failureTool') }}
                </option>
              </select>
              <span class="workspace-modal__field-help">{{
                translate('header.workspaceDialog.failureHelp')
              }}</span>
            </div>
          </div>
        </section>

        <section class="workspace-modal__section">
          <h3>{{ translate('header.workspaceDialog.resetHeading') }}</h3>
          <p>{{ translate('header.workspaceDialog.resetDescription') }}</p>
          <div class="workspace-modal__actions">
            <button
              type="button"
              class="workspace-modal__secondary"
              :disabled="busy || !!confirmation"
              @click="requestReset"
            >
              <RefreshCw :size="15" aria-hidden="true" />
              {{ translate('header.workspaceDialog.reset') }}
            </button>
          </div>
        </section>

        <section v-if="confirmation" class="workspace-modal__confirmation" role="alert">
          <h3>
            {{
              translate(
                confirmation === 'restore'
                  ? 'header.workspaceDialog.restoreHeading'
                  : 'header.workspaceDialog.resetConfirmHeading',
              )
            }}
          </h3>
          <p>{{ translate('header.workspaceDialog.replaceWarning') }}</p>
          <div class="workspace-modal__actions">
            <button
              ref="confirmationButton"
              type="button"
              class="workspace-modal__danger"
              :disabled="busy"
              @click="confirmReplacement"
            >
              {{
                translate(
                  confirmation === 'restore'
                    ? 'header.workspaceDialog.restore'
                    : 'header.workspaceDialog.reset',
                )
              }}
            </button>
            <button
              type="button"
              class="workspace-modal__secondary"
              :disabled="busy"
              @click="cancelReplacement"
            >
              {{ translate('header.workspaceDialog.cancel') }}
            </button>
          </div>
        </section>
        <p v-if="error" class="workspace-modal__error" role="alert">{{ error }}</p>
        <p v-if="feedback" class="workspace-modal__notice" role="status">{{ feedback }}</p>
      </div>

      <footer class="workspace-modal__footer">
        <span>{{ translate('header.workspaceDialog.footer') }}</span>
        <button type="button" class="workspace-modal__done" @click="$emit(MODAL_EVENTS.close)">
          {{ translate('header.workspaceDialog.done') }}
          <ArrowRight :size="15" aria-hidden="true" />
        </button>
      </footer>
    </dialog>
  </Teleport>
</template>

<style scoped lang="scss" src="./WorkspaceModal.scss"></style>
