import { getLocale, getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";

export default async function KnowledgePage() {
  const [locale, t] = await Promise.all([
    getLocale(),
    getTranslations("Knowledge"),
  ]);

  return (
    <>
      <h1>{t("title")}</h1>
      <nav aria-label={t("language")}>
        <ul className="workspace-links">
          <li>
            <Link
              href="/knowledge"
              locale="en"
              lang="en"
              aria-current={locale === "en" ? "page" : undefined}
            >
              English
            </Link>
          </li>
          <li>
            <Link
              href="/knowledge"
              locale="de"
              lang="de"
              aria-current={locale === "de" ? "page" : undefined}
            >
              Deutsch
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
}
