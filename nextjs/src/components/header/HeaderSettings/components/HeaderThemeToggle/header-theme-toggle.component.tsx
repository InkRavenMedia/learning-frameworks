"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

import BaseButton from "@/components/generic/BaseButton/base-button.component";
import { useHeaderTranslations } from "@/components/header/Header/header.functions";

import {
  getTheme,
  subscribeToTheme,
  toggleTheme,
} from "./header-theme-toggle.functions";
import styles from "./HeaderThemeToggle.module.scss";

export default function HeaderThemeToggle() {
  const translations = useHeaderTranslations();
  const theme = useSyncExternalStore(subscribeToTheme, getTheme, () => "dark");
  const isDark = theme === "dark";
  const title = isDark ? translations.switchToLightLabel : translations.switchToDarkLabel;
  const Icon = isDark ? Sun : Moon;

  return (
    <BaseButton
      className={styles.theme_toggle}
      role="switch"
      aria-checked={isDark}
      aria-label={translations.darkModeLabel}
      title={title}
      onClick={toggleTheme}
    >
      <Icon className={styles.theme_toggle__icon} aria-hidden="true" />
    </BaseButton>
  );
}
