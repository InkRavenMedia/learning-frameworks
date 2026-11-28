import { getTranslations } from "next-intl/server";

export default async function McpPage() {
  const t = await getTranslations("Workspace");
  return <h1>{t("mcp")}</h1>;
}
