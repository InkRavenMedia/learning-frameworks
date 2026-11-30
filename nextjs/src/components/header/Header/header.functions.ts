import { useTranslations } from "next-intl";

import { displayName } from "@/package.json";

const navigation = [
  { href: "/chat", key: "chat" },
  { href: "/knowledge", key: "knowledge" },
  { href: "/mcp", key: "mcpTools" },
  { href: "/activity", key: "activity" },
] as const;

export function useHeaderTranslations() {
  const translate = useTranslations("header");

  return {
    homeLabel: translate("home", { appName: displayName }),
    navigationLabel: translate("mainNavigation"),
    openMenuLabel: translate("openMenu"),
    links: navigation.map(({ href, key }) => ({ href, label: translate(key) })),
  };
}
