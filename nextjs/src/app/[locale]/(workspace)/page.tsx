import { getLocale } from "next-intl/server";

import { redirect } from "@/i18n/navigation";

export default async function WorkspaceHome() {
  const locale = await getLocale();
  redirect({ href: "/chat", locale });
}
