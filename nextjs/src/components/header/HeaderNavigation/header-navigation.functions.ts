import { useTranslations } from "next-intl";

import { CHAT_PATH } from "@/i18n/routing";

const navigation = [
  { href: CHAT_PATH, key: "chat" },
  { href: "/knowledge", key: "knowledge" },
  { href: "/mcp", key: "mcpTools" },
  { href: "/activity", key: "activity" },
] as const;

export function useHeaderNavigationTranslations() {
  const translate = useTranslations("header");

  return {
    label: translate("mainNavigation"),
    items: navigation.map(({ href, key }) => ({ href, label: translate(key) })),
  };
}
