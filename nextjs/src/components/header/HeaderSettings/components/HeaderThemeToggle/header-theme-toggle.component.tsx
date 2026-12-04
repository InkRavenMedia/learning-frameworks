"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

import BaseButton from "@/components/generic/BaseButton/base-button.component";

import { useHeaderSettingsTranslations } from "../../header-settings.functions";
import {
  getTheme,
  subscribeToTheme,
  toggleTheme,
} from "./header-theme-toggle.functions";
import styles from "./HeaderThemeToggle.module.scss";

export default function HeaderThemeToggle() {
  const translations = useHeaderSettingsTranslations();
  const theme = useSyncExternalStore(subscribeToTheme, getTheme, () => "dark");
  const isDark = theme === "dark";
  const title = isDark ? translations.switchToLight : translations.switchToDark;
  const Icon = isDark ? Sun : Moon;

  return (
    <BaseButton
      className={styles.theme_toggle}
      role="switch"
      aria-checked={isDark}
      aria-label={translations.darkMode}
      title={title}
      onClick={toggleTheme}
    >
      <Icon className={styles.theme_toggle__icon} aria-hidden="true" />
    </BaseButton>
  );
}
