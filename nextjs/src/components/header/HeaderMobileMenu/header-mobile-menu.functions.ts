import { useTranslations } from "next-intl";
import { useId, useLayoutEffect, useRef, useSyncExternalStore } from "react";

import { usePathname } from "@/i18n/navigation";

// Retain the open menu when changing locale on the same page remounts the header.
let openPathname: string | null = null;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function setOpenPathname(pathname: string | null) {
  if (openPathname === pathname) return;
  openPathname = pathname;
  listeners.forEach((listener) => listener());
}

export function closeMobileMenu() {
  setOpenPathname(null);
}

export function useHeaderMobileMenuTranslations() {
  const translate = useTranslations("header");

  return {
    get openMenu() {
      return translate("openMenu");
    },
    get mobileMenu() {
      return translate("mobileMenu");
    },
    get closeMenu() {
      return translate("closeMenu");
    },
  };
}

export function useMobileMenu() {
  const menuId = useId();
  const panelRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const openedPathname = useSyncExternalStore(subscribe, () => openPathname, () => null);
  const isOpen = openedPathname !== null && openedPathname === pathname;

  function close() {
    closeMobileMenu();
    triggerRef.current?.focus({ preventScroll: true });
  }

  useLayoutEffect(() => {
    if (!isOpen) {
      if (openedPathname !== null) closeMobileMenu();
      return;
    }

    const panel = panelRef.current;
    const trigger = triggerRef.current;
    if (!panel || !trigger) return;

    if (!trigger.getClientRects().length) {
      closeMobileMenu();
      return;
    }

    panel.scrollTop = 0;
    if (document.activeElement === document.body) {
      trigger.focus({ preventScroll: true });
    }

    const handleResize = () => {
      if (trigger.getClientRects().length) return;
      closeMobileMenu();
      trigger.closest("header")?.querySelector("a")?.focus({ preventScroll: true });
    };

    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      event.preventDefault();
      closeMobileMenu();
      trigger.focus({ preventScroll: true });
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleKeydown);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeydown);
    };
  }, [isOpen, openedPathname]);

  function toggle() {
    if (isOpen) {
      close();
    } else {
      setOpenPathname(pathname);
    }
  }

  return {
    elements: {
      trigger: { ref: triggerRef },
      panel: { ref: panelRef },
    },
    menu: { id: menuId, isOpen, toggle, close },
  };
}
