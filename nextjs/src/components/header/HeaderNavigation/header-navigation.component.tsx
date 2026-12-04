"use client";

import { usePathname } from "@/i18n/navigation";

import HeaderNavigationItem from "./components/HeaderNavigationItem/header-navigation-item.component";
import styles from "./HeaderNavigation.module.scss";

type HeaderNavigationProps = {
  label: string;
  links: { href: string; label: string }[];
  vertical?: boolean;
  onNavigate?: () => void;
};

export default function HeaderNavigation({
  label,
  links,
  vertical,
  onNavigate,
}: HeaderNavigationProps) {
  const pathname = usePathname();
  const className = [styles.navigation, vertical && styles.navigation__vertical]
    .filter(Boolean)
    .join(" ");

  return (
    <nav className={className} aria-label={label}>
      {links.map((link, index) => (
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
