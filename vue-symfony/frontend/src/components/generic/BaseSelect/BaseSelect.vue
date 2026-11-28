<script setup lang="ts" generic="Value extends string">
import { Check, ChevronDown } from '@lucide/vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'
import { useBaseSelect, type BaseSelectProps } from '@/features/generic/use-base-select'

const props = defineProps<BaseSelectProps<Value>>()
const selectedValue = defineModel<Value>({ required: true })
const {
  root,
  trigger,
  listbox,
  listboxId,
  isOpen,
  activeIndex,
  selectedOption,
  highlight,
  open,
  close,
  select,
  onKeydown,
  onBlur,
} = useBaseSelect(props, selectedValue)
</script>

<template>
  <div ref="root" class="base-select">
    <BaseButton
      ref="trigger"
      role="combobox"
      class="base-select__trigger"
      :disabled="disabled || options.length === 0"
      :aria-label="label"
      :title="label"
      aria-haspopup="listbox"
      :aria-expanded="isOpen"
      :aria-controls="isOpen ? listboxId : undefined"
      :aria-activedescendant="isOpen ? `${listboxId}-${activeIndex}` : undefined"
      :action="() => (isOpen ? close() : open())"
      @keydown="onKeydown"
      @blur="onBlur"
    >
      <slot name="icon" />
      <span class="base-select__value" :lang="selectedOption?.lang">{{
        selectedOption?.label
      }}</span>
      <ChevronDown class="base-select__chevron" aria-hidden="true" />
    </BaseButton>

    <ul
      v-if="isOpen"
      :id="listboxId"
      ref="listbox"
      role="listbox"
      class="base-select__listbox"
      :aria-label="label"
    >
      <li
        v-for="(option, index) in options"
        :id="`${listboxId}-${index}`"
        :key="option.value"
        role="option"
        class="base-select__option"
        :lang="option.lang"
        :aria-selected="option.value === selectedValue"
        :data-active="index === activeIndex"
        @mousedown.prevent
        @pointermove="highlight(index)"
        @click="select(index, true)"
      >
        <span class="base-select__value">{{ option.label }}</span>
        <Check
          v-if="option.value === selectedValue"
          class="base-select__check"
          aria-hidden="true"
        />
      </li>
    </ul>
  </div>
</template>

<style scoped lang="scss" src="./BaseSelect.scss"></style>
