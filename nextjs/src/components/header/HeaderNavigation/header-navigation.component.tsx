"use client";

import { usePathname } from "@/i18n/navigation";

import HeaderNavigationItem from "./components/HeaderNavigationItem/header-navigation-item.component";
import styles from "./HeaderNavigation.module.scss";

type HeaderNavigationProps = {
  label: string;
  links: { href: string; label: string }[];
};

export default function HeaderNavigation({ label, links }: HeaderNavigationProps) {
  const pathname = usePathname();

  return (
    <nav className={styles.navigation} aria-label={label}>
      {links.map((link, index) => (
        <HeaderNavigationItem
          key={link.href}
          href={link.href}
          label={link.label}
          order={index + 1}
          isActive={pathname === link.href}
        />
      ))}
    </nav>
  );
}
