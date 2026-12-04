import { Check, ChevronDown } from "lucide-react";

import BaseButton from "@/components/generic/BaseButton/base-button.component";

import { type BaseSelectProps, useBaseSelect } from "./base-select.functions";
import styles from "./BaseSelect.module.scss";

export default function BaseSelect<Value extends string>({
  label,
  options,
  value,
  onValueChange,
  className,
  icon,
  disabled,
}: BaseSelectProps<Value>) {
  const baseSelect = useBaseSelect({ options, value, onValueChange, disabled });
  const dropdown = baseSelect.dropdown;
  const isOpen = dropdown.activeIndex !== null;

  return (
    <div
      {...baseSelect.elements.root}
      className={className ? `${styles.base_select} ${className}` : styles.base_select}
    >
      <BaseButton
        {...baseSelect.elements.trigger}
        role="combobox"
        className={styles.base_select__trigger}
        aria-label={label}
        title={label}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={isOpen ? dropdown.listboxId : undefined}
        aria-activedescendant={
          isOpen ? `${dropdown.listboxId}-${dropdown.activeIndex}` : undefined
        }
        disabled={dropdown.isDisabled}
        onClick={dropdown.toggle}
        onKeyDown={dropdown.handleKeyDown}
        onBlur={dropdown.handleBlur}
      >
        {icon}
        <span
          className={styles.base_select__value}
          lang={dropdown.selectedOption?.lang}
        >
          {dropdown.selectedOption?.label}
        </span>
        <ChevronDown className={styles.base_select__chevron} aria-hidden="true" />
      </BaseButton>

      {isOpen && (
        <ul
          {...baseSelect.elements.listbox}
          id={dropdown.listboxId}
          className={styles.base_select__listbox}
          role="listbox"
          aria-label={label}
        >
          {options.map((option, index) => (
            <li
              key={option.value}
              id={`${dropdown.listboxId}-${index}`}
              className={styles.base_select__option}
              role="option"
              lang={option.lang}
              aria-selected={option.value === value}
              data-active={index === dropdown.activeIndex}
              onMouseDown={(event) => event.preventDefault()}
              onPointerMove={(event) => {
                if (event.pointerType !== "touch") dropdown.highlight(index);
              }}
              onClick={() => dropdown.select(index)}
            >
              <span className={styles.base_select__value}>{option.label}</span>
              {option.value === value && (
                <Check className={styles.base_select__check} aria-hidden="true" />
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
