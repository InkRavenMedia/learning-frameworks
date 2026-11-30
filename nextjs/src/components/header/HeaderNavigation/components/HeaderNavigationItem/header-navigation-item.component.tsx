import { Link } from "@/i18n/navigation";

import styles from "./HeaderNavigationItem.module.scss";

type HeaderNavigationItemProps = {
  href: string;
  label: string;
  order: number;
  isActive: boolean;
};

export default function HeaderNavigationItem({
  href,
  label,
  order,
  isActive,
}: HeaderNavigationItemProps) {
  return (
    <Link
      href={href}
      className={styles.link}
      aria-current={isActive ? "page" : undefined}
    >
      <span className={styles.number} aria-hidden="true">
        {String(order).padStart(2, "0")}
      </span>
      {label}
    </Link>
  );
}
