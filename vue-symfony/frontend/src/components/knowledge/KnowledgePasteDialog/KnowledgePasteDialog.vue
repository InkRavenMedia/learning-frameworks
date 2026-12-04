<script setup lang="ts">
import { ref, useId } from 'vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import BaseDialog from '@/components/generic/BaseDialog/BaseDialog.vue'
import { ButtonVariant } from '@/components/generic/BaseButton/button-config'
import { useKnowledgeLibraryTranslations } from '@/features/knowledge/use-knowledge-library-translations'

defineProps<{ busy: boolean; error: string }>()
const emit = defineEmits<{ close: []; save: [input: { name: string; text: string }] }>()
const translations = useKnowledgeLibraryTranslations()
const name = ref(translations.value.noteName)
const text = ref('')
const nameId = useId()
const textId = useId()
</script>

<template>
  <BaseDialog
    :title="translations.pasteTitle"
    :close-label="translations.cancel"
    wide
    @close="emit('close')"
  >
    <form class="knowledge-paste-dialog" @submit.prevent="emit('save', { name, text })">
      <label :for="nameId">{{ translations.name }}</label>
      <input :id="nameId" v-model="name" required maxlength="200" autofocus :disabled="busy" />

      <label :for="textId">{{ translations.note }}</label>
      <textarea
        :id="textId"
        v-model="text"
        required
        rows="10"
        maxlength="1048576"
        :disabled="busy"
      />

      <p v-if="error" role="alert">{{ error }}</p>
      <BaseButton
        type="submit"
        :variant="ButtonVariant.Primary"
        :disabled="busy || !name.trim() || !text.trim()"
      >
        {{ translations.addNote }}
      </BaseButton>
    </form>
  </BaseDialog>
</template>

<style scoped lang="scss" src="./KnowledgePasteDialog.scss"></style>
