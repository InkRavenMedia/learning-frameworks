import { defineRouting } from "next-intl/routing";

export const CHAT_PATH = "/chat";

export const routing = defineRouting({
  locales: ["en", "de"],
  defaultLocale: "en",
  localeCookie: {
    name: "ai-lab.locale",
    maxAge: 60 * 60 * 24 * 365,
    path: "/",
  },
});
