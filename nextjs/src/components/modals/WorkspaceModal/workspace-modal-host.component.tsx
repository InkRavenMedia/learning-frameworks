"use client";

import { type ReactNode, useEffect, useId, useRef } from "react";

import WorkspaceModal from "./workspace-modal.component";
import { WorkspaceModalContext } from "./workspace-modal.functions";

export default function WorkspaceModalHost({ children }: { children: ReactNode }) {
  const dialogId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);

  function open() {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  useEffect(() => {
    window.addEventListener("popstate", close);
    return () => window.removeEventListener("popstate", close);
  }, []);

  return (
    <WorkspaceModalContext.Provider value={{ dialogId, open }}>
      {children}
      <WorkspaceModal id={dialogId} ref={dialogRef} onClose={close} />
    </WorkspaceModalContext.Provider>
  );
}
