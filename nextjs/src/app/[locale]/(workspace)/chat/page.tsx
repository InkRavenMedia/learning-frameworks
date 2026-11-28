import { getTranslations } from "next-intl/server";

export default async function ChatPage() {
  const t = await getTranslations("Workspace");
  return <h1>{t("chat")}</h1>;
}
