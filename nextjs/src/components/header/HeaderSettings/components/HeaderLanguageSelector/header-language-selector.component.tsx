"use client";

import { Languages } from "lucide-react";

import BaseSelect from "@/components/generic/BaseSelect/base-select.component";

import { useHeaderLanguageSelector } from "./header-language-selector.functions";
import styles from "./HeaderLanguageSelector.module.scss";

export default function HeaderLanguageSelector() {
  const { currentLocale, label, options, changeLocale } =
    useHeaderLanguageSelector();

  return (
    <BaseSelect
      className={styles.selector}
      label={label}
      options={options}
      value={currentLocale}
      onValueChange={changeLocale}
      icon={<Languages className={styles.selector__icon} aria-hidden="true" />}
    />
  );
}
