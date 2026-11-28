import { getTranslations } from "next-intl/server";

export default async function ActivityPage() {
  const t = await getTranslations("Workspace");
  return <h1>{t("activity")}</h1>;
}
