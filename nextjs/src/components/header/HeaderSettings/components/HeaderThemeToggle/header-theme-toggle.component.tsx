"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSyncExternalStore } from "react";

import BaseButton from "@/components/generic/BaseButton/base-button.component";

import {
  getTheme,
  subscribeToTheme,
  toggleTheme,
} from "./header-theme-toggle.functions";
import styles from "./HeaderThemeToggle.module.scss";

export default function HeaderThemeToggle() {
  const translate = useTranslations("header");
  const theme = useSyncExternalStore(subscribeToTheme, getTheme, () => "dark");
  const isDark = theme === "dark";
  const Icon = isDark ? Sun : Moon;

  return (
    <BaseButton
      className={styles.theme_toggle}
      role="switch"
      aria-checked={isDark}
      aria-label={translate("darkMode")}
      title={translate(isDark ? "switchToLight" : "switchToDark")}
      onClick={toggleTheme}
    >
      <Icon className={styles.theme_toggle__icon} aria-hidden="true" />
    </BaseButton>
  );
}
