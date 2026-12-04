<script setup lang="ts">
import { Download, RefreshCw, Upload } from '@lucide/vue'
import { ref, watch } from 'vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import { ButtonVariant } from '@/components/generic/BaseButton/button-config'
import { useWorkspaceControls } from '@/features/workspace/use-workspace-controls'
import { WORKSPACE_STORAGE_STATUS } from '@/features/workspace/workspace-config'

const {
  workspace,
  translations,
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
</script>

<template>
  <div class="workspace-modal__body">
    <section class="workspace-modal__section">
      <h3>
        {{
          workspace.storage.status === WORKSPACE_STORAGE_STATUS.Saved
            ? translations.savedHeading
            : translations.sessionHeading
        }}
      </h3>
      <p>{{ translations.description }}</p>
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
          {{ translations.export }}
        </BaseButton>
        <BaseButton
          :variant="ButtonVariant.Secondary"
          :disabled="busy || !!confirmation"
          :action="() => importInput?.click()"
        >
          <Upload :size="15" aria-hidden="true" />
          {{ translations.import }}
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
        {{ translations.backupNotice }}
      </p>
    </section>

    <section class="workspace-modal__section">
      <h3>{{ translations.demoHeading }}</h3>
      <p>{{ translations.demoDescription }}</p>
      <div class="workspace-modal__controls">
        <label class="workspace-modal__toggle">
          <input v-model="slow" type="checkbox" />
          <span>{{ translations.slow }}</span>
        </label>
        <label class="workspace-modal__toggle">
          <input v-model="noResults" type="checkbox" />
          <span>{{ translations.noResults }}</span>
        </label>
        <div class="workspace-modal__field">
          <label for="workspace-failure">{{ translations.failNext }}</label>
          <select id="workspace-failure" v-model="failNext">
            <option value="">{{ translations.failureNone }}</option>
            <option value="ingestion">
              {{ translations.failureIngestion }}
            </option>
            <option value="chat">{{ translations.failureChat }}</option>
            <option value="tool">{{ translations.failureTool }}</option>
          </select>
          <span class="workspace-modal__field-help">{{ translations.failureHelp }}</span>
        </div>
      </div>
    </section>

    <section class="workspace-modal__section">
      <h3>{{ translations.resetHeading }}</h3>
      <p>{{ translations.resetDescription }}</p>
      <div class="workspace-modal__actions">
        <BaseButton
          :variant="ButtonVariant.Secondary"
          :disabled="busy || !!confirmation"
          :action="requestReset"
        >
          <RefreshCw :size="15" aria-hidden="true" />
          {{ translations.reset }}
        </BaseButton>
      </div>
    </section>

    <section v-if="confirmation" class="workspace-modal__confirmation" role="alert">
      <h3>
        {{
          confirmation === 'restore'
            ? translations.restoreHeading
            : translations.resetConfirmHeading
        }}
      </h3>
      <p>{{ translations.replaceWarning }}</p>
      <div class="workspace-modal__actions">
        <BaseButton
          ref="confirmationButton"
          :variant="ButtonVariant.Danger"
          :disabled="busy"
          :action="confirmReplacement"
        >
          {{ confirmation === 'restore' ? translations.restore : translations.reset }}
        </BaseButton>
        <BaseButton :variant="ButtonVariant.Secondary" :disabled="busy" :action="cancelReplacement">
          {{ translations.cancel }}
        </BaseButton>
      </div>
    </section>
    <p v-if="error" class="workspace-modal__error" role="alert">{{ error }}</p>
    <p v-if="feedback" class="workspace-modal__notice" role="status">{{ feedback }}</p>
  </div>
</template>

<style scoped lang="scss" src="./WorkspaceModalBody.scss"></style>
