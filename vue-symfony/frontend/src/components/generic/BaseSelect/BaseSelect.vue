<script setup lang="ts" generic="Value extends string">
import { Check, ChevronDown } from '@lucide/vue'

import BaseButton from '@/components/generic/BaseButton/BaseButton.vue'

import { useBaseSelect, type BaseSelectProps } from './base-select.functions'
import styles from './BaseSelect.module.scss'

const props = defineProps<BaseSelectProps<Value>>()
const selectedValue = defineModel<Value>({ required: true })
const baseSelect = useBaseSelect(props, selectedValue)
const dropdown = baseSelect.dropdown
</script>

<template>
  <div :ref="baseSelect.elements.root" :class="styles.base_select">
    <BaseButton
      :ref="baseSelect.elements.trigger"
      role="combobox"
      :class="styles.base_select__trigger"
      :disabled="disabled || options.length === 0"
      :aria-label="label"
      :title="label"
      aria-haspopup="listbox"
      :aria-expanded="dropdown.isOpen"
      :aria-controls="dropdown.isOpen ? dropdown.listboxId : undefined"
      :aria-activedescendant="
        dropdown.isOpen ? `${dropdown.listboxId}-${dropdown.activeIndex}` : undefined
      "
      :action="dropdown.toggle"
      @keydown="dropdown.onKeydown"
      @blur="dropdown.onBlur"
    >
      <component v-if="icon" :is="icon" :class="styles.base_select__icon" aria-hidden="true" />
      <span :class="styles.base_select__value" :lang="dropdown.selectedOption?.lang">
        {{ dropdown.selectedOption?.label }}
      </span>
      <ChevronDown :class="styles.base_select__chevron" aria-hidden="true" />
    </BaseButton>

    <ul
      v-if="dropdown.isOpen"
      :id="dropdown.listboxId"
      :ref="baseSelect.elements.listbox"
      role="listbox"
      :class="styles.base_select__listbox"
      :aria-label="label"
    >
      <li
        v-for="(option, index) in options"
        :id="`${dropdown.listboxId}-${index}`"
        :key="option.value"
        role="option"
        :class="styles.base_select__option"
        :lang="option.lang"
        :aria-selected="option.value === selectedValue"
        :data-active="index === dropdown.activeIndex"
        @mousedown.prevent
        @pointermove="dropdown.highlight(index)"
        @click="dropdown.select(index, true)"
      >
        <span :class="styles.base_select__value">{{ option.label }}</span>
        <Check
          v-if="option.value === selectedValue"
          :class="styles.base_select__check"
          aria-hidden="true"
        />
      </li>
    </ul>
  </div>
</template>
