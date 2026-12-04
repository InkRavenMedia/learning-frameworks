import { getLocale } from "next-intl/server";

import { redirect } from "@/i18n/navigation";
import { CHAT_PATH } from "@/i18n/routing";

export default async function WorkspaceHome() {
  const locale = await getLocale();
  redirect({ href: CHAT_PATH, locale });
}
