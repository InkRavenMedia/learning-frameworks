"use client";

import { usePathname } from "@/i18n/navigation";

import HeaderNavigationItem from "./components/HeaderNavigationItem/header-navigation-item.component";
import { useHeaderNavigationTranslations } from "./header-navigation.functions";
import styles from "./HeaderNavigation.module.scss";

type HeaderNavigationProps = {
  vertical?: boolean;
  onNavigate?: () => void;
};

export default function HeaderNavigation({
  vertical,
  onNavigate,
}: HeaderNavigationProps) {
  const pathname = usePathname();
  const { label, items } = useHeaderNavigationTranslations();
  const className = [styles.navigation, vertical && styles.navigation__vertical]
    .filter(Boolean)
    .join(" ");

  return (
    <nav className={className} aria-label={label}>
      {items.map((link, index) => (
        <HeaderNavigationItem
          key={link.href}
          href={link.href}
          label={link.label}
          order={index + 1}
          isActive={pathname === link.href}
          vertical={vertical}
          onNavigate={onNavigate}
        />
      ))}
    </nav>
  );
}
