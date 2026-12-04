import { Link } from "@/i18n/navigation";

import styles from "./HeaderNavigationItem.module.scss";

type HeaderNavigationItemProps = {
  href: string;
  label: string;
  order: number;
  isActive: boolean;
  vertical?: boolean;
  onNavigate?: () => void;
};

export default function HeaderNavigationItem({
  href,
  label,
  order,
  isActive,
  vertical,
  onNavigate,
}: HeaderNavigationItemProps) {
  const className = [styles.link, vertical && styles.link__vertical]
    .filter(Boolean)
    .join(" ");

  return (
    <Link
      href={href}
      className={className}
      aria-current={isActive ? "page" : undefined}
      onNavigate={onNavigate}
    >
      <span className={styles.number} aria-hidden="true">
        {String(order).padStart(2, "0")}
      </span>
      {label}
    </Link>
  );
}
