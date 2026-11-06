<script setup lang="ts">
import { ArrowRight, Download, RefreshCw, Upload, X } from '@lucide/vue'
import { ref, watchEffect } from 'vue'

import { WORKSPACE_TRANSLATION } from '@/features/workspace/workspace-config'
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
            {{ translate(WORKSPACE_TRANSLATION.eyebrow) }}
          </p>
          <h2 id="workspace-dialog-title">
            {{ translate(WORKSPACE_TRANSLATION.title) }}
          </h2>
        </div>

        <button
          type="button"
          class="workspace-modal__close"
          :aria-label="translate(WORKSPACE_TRANSLATION.close)"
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
            <button
              type="button"
              class="workspace-modal__done"
              :disabled="busy || !!confirmation"
              @click="exportWorkspace"
            >
              <Download :size="15" aria-hidden="true" />
              {{ translate(WORKSPACE_TRANSLATION.export) }}
            </button>
            <button
              type="button"
              class="workspace-modal__secondary"
              :disabled="busy || !!confirmation"
              @click="importInput?.click()"
            >
              <Upload :size="15" aria-hidden="true" />
              {{ translate(WORKSPACE_TRANSLATION.import) }}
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
            <button
              type="button"
              class="workspace-modal__secondary"
              :disabled="busy || !!confirmation"
              @click="requestReset"
            >
              <RefreshCw :size="15" aria-hidden="true" />
              {{ translate(WORKSPACE_TRANSLATION.reset) }}
            </button>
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
                    ? WORKSPACE_TRANSLATION.restore
                    : WORKSPACE_TRANSLATION.reset,
                )
              }}
            </button>
            <button
              type="button"
              class="workspace-modal__secondary"
              :disabled="busy"
              @click="cancelReplacement"
            >
              {{ translate(WORKSPACE_TRANSLATION.cancel) }}
            </button>
          </div>
        </section>
        <p v-if="error" class="workspace-modal__error" role="alert">{{ error }}</p>
        <p v-if="feedback" class="workspace-modal__notice" role="status">{{ feedback }}</p>
      </div>

      <footer class="workspace-modal__footer">
        <span>{{ translate(WORKSPACE_TRANSLATION.footer) }}</span>
        <button type="button" class="workspace-modal__done" @click="$emit(MODAL_EVENTS.close)">
          {{ translate(WORKSPACE_TRANSLATION.done) }}
          <ArrowRight :size="15" aria-hidden="true" />
        </button>
      </footer>
    </dialog>
  </Teleport>
</template>

<style scoped lang="scss" src="./WorkspaceModal.scss"></style>
