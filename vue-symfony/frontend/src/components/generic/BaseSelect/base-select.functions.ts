import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, useId, watch } from 'vue'
import type { Component, Ref } from 'vue'

export interface BaseSelectProps<Value extends string> {
  label: string
  options: readonly { value: Value; label: string; lang?: string }[]
  icon?: Component
  disabled?: boolean
}

export function useBaseSelect<Value extends string>(
  props: Readonly<BaseSelectProps<Value>>,
  selectedValue: Ref<Value>,
) {
  const root = ref<HTMLDivElement | null>(null)
  const trigger = ref<{ focus(): void } | null>(null)
  const listbox = ref<HTMLUListElement | null>(null)
  const listboxId = `base-select-${useId()}`
  const isOpen = ref(false)
  const activeIndex = ref(0)
  const selectedOption = computed(() =>
    props.options.find((option) => option.value === selectedValue.value),
  )
  let search = ''
  let lastTypedAt = 0

  function highlight(index: number) {
    activeIndex.value = Math.max(0, Math.min(index, props.options.length - 1))
    void nextTick(() => {
      listbox.value?.children[activeIndex.value]?.scrollIntoView?.({ block: 'nearest' })
    })
  }

  function open(index = props.options.findIndex((option) => option.value === selectedValue.value)) {
    if (props.disabled || props.options.length === 0) return
    isOpen.value = true
    highlight(index)
  }

  function close() {
    isOpen.value = false
    search = ''
  }

  function toggle() {
    if (isOpen.value) close()
    else open()
  }

  function select(index = activeIndex.value, restoreFocus = false) {
    const option = props.options[index]
    if (option) selectedValue.value = option.value
    close()
    if (restoreFocus) trigger.value?.focus()
  }

  function onBlur() {
    if (isOpen.value) select()
  }

  function onPointerDown(event: PointerEvent) {
    if (isOpen.value && event.target instanceof Node && !root.value?.contains(event.target))
      select()
  }

  function onKeydown(event: KeyboardEvent) {
    if (props.disabled) return
    const wasOpen = isOpen.value

    switch (event.key) {
      case 'Tab':
        if (wasOpen) select()
        return
      case 'Escape':
        if (!wasOpen) return
        event.preventDefault()
        event.stopPropagation()
        close()
        return
      case 'Enter':
      case ' ':
        event.preventDefault()
        if (wasOpen) select()
        else open()
        return
      case 'ArrowDown':
        event.preventDefault()
        if (wasOpen) highlight(activeIndex.value + 1)
        else open()
        return
      case 'ArrowUp':
        event.preventDefault()
        if (wasOpen && event.altKey) select()
        else if (wasOpen) highlight(activeIndex.value - 1)
        else open(0)
        return
      case 'Home':
      case 'End':
        event.preventDefault()
        open(event.key === 'Home' ? 0 : props.options.length - 1)
        return
      case 'PageDown':
      case 'PageUp':
        if (!wasOpen) return
        event.preventDefault()
        highlight(activeIndex.value + (event.key === 'PageDown' ? 10 : -10))
        return
    }

    if (event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) return
    event.preventDefault()
    if (!wasOpen) open()
    const now = Date.now()
    search =
      now - lastTypedAt < 500
        ? search + event.key.toLocaleLowerCase()
        : event.key.toLocaleLowerCase()
    lastTypedAt = now
    const query = [...search].every((character) => character === search[0]) ? search[0]! : search
    const start = query.length === 1 ? activeIndex.value + 1 : activeIndex.value
    for (let offset = 0; offset < props.options.length; offset++) {
      const index = (start + offset) % props.options.length
      if (props.options[index]?.label.toLocaleLowerCase().startsWith(query)) {
        highlight(index)
        break
      }
    }
  }

  watch([() => props.disabled, () => props.options], () => {
    if (props.disabled || props.options.length === 0) close()
    else if (isOpen.value) highlight(activeIndex.value)
  })

  onMounted(() => document.addEventListener('pointerdown', onPointerDown))
  onBeforeUnmount(() => document.removeEventListener('pointerdown', onPointerDown))

  return {
    elements: { root, trigger, listbox },
    dropdown: reactive({
      listboxId,
      isOpen,
      activeIndex,
      selectedOption,
      highlight,
      toggle,
      select,
      onKeydown,
      onBlur,
    }),
  }
}
