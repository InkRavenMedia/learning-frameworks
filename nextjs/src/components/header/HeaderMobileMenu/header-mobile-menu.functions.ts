import { type RefObject, useLayoutEffect, useSyncExternalStore } from "react";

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

function clearOpenMenu() {
  setOpenPathname(null);
}

export function useMobileMenu(
  dialogRef: RefObject<HTMLDialogElement | null>,
  triggerRef: RefObject<HTMLButtonElement | null>,
  closeButtonRef: RefObject<HTMLButtonElement | null>,
) {
  const pathname = usePathname();
  const openedPathname = useSyncExternalStore(subscribe, () => openPathname, () => null);
  const isOpen = openedPathname !== null && openedPathname === pathname;

  function close() {
    dialogRef.current?.close();
    clearOpenMenu();
    triggerRef.current?.focus({ preventScroll: true });
  }

  useLayoutEffect(() => {
    if (!isOpen) {
      if (openedPathname !== null) clearOpenMenu();
      return;
    }

    const dialog = dialogRef.current;
    const trigger = triggerRef.current;
    if (!dialog || !trigger) return;

    if (!trigger.getClientRects().length) {
      clearOpenMenu();
      return;
    }

    dialog.showModal();
    closeButtonRef.current?.focus();
    dialog.scrollTop = 0;

    const handleResize = () => {
      if (trigger.getClientRects().length) return;
      dialog.close();
      clearOpenMenu();
      trigger.closest("header")?.querySelector("a")?.focus();
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      if (dialog.open) dialog.close();
    };
  }, [closeButtonRef, dialogRef, isOpen, openedPathname, triggerRef]);

  return { isOpen, open: () => setOpenPathname(pathname), close };
}
