import { computed } from 'vue'
import type { Ref } from 'vue'

interface ChatComposerSubmissionOptions {
  draft: Readonly<Ref<string>>
  disabled: Readonly<Ref<boolean>>
  onSubmit: () => void
}

export function useChatComposerSubmission({
  draft,
  disabled,
  onSubmit,
}: ChatComposerSubmissionOptions) {
  const canSubmit = computed(() => !disabled.value && draft.value.trim().length > 0)

  function submit() {
    if (!canSubmit.value) {
      return
    }

    onSubmit()
  }

  function submitOnEnter(event: KeyboardEvent) {
    if (event.isComposing) {
      return
    }

    event.preventDefault()
    submit()
  }

  return {
    canSubmit,
    submit,
    submitOnEnter,
  }
}
