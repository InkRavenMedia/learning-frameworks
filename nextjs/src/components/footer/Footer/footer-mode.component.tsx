"use client";

import { useEffect, useState } from "react";

import { APP_INFO_PATH, APP_MODE, isAppMode } from "@/api/app-info";
import { fetchJson, isJsonObject } from "@/api/json/fetch";

import {
  type FooterMode,
  MODE_UNAVAILABLE,
  useFooterModeTranslations,
} from "./footer.functions";

export default function FooterMode() {
  const [mode, setMode] = useState<FooterMode>(APP_MODE.Demo);
  const translations = useFooterModeTranslations(mode);

  useEffect(() => {
    const request = new AbortController();

    async function loadMode() {
      try {
        const data = await fetchJson(APP_INFO_PATH, { signal: request.signal });
        if (request.signal.aborted) {
          return;
        }

        if (isJsonObject(data) && isAppMode(data.mode)) {
          setMode(data.mode);
        } else {
          setMode(MODE_UNAVAILABLE);
        }
      } catch {
        if (!request.signal.aborted) {
          setMode(MODE_UNAVAILABLE);
        }
      }
    }

    void loadMode();
    return () => request.abort();
  }, []);

  return <span>{translations.modeLabel} · {translations.localOnly}</span>;
}
