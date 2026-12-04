"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSyncExternalStore } from "react";

import BaseButton from "@/components/generic/BaseButton/base-button.component";
import styles from "@/components/header/HeaderSettings/HeaderSettings.module.scss";

import {
  getTheme,
  subscribeToTheme,
  toggleTheme,
} from "./header-theme-toggle.functions";

export default function HeaderThemeToggle() {
  const translate = useTranslations("header");
  const theme = useSyncExternalStore(subscribeToTheme, getTheme, () => "dark");
  const isDark = theme === "dark";
  const Icon = isDark ? Sun : Moon;

  return (
    <BaseButton
      className={styles.settings_control}
      role="switch"
      aria-checked={isDark}
      aria-label={translate("darkMode")}
      title={translate(isDark ? "switchToLight" : "switchToDark")}
      onClick={toggleTheme}
    >
      <Icon className={styles.settings_control__icon} aria-hidden="true" />
    </BaseButton>
  );
}
