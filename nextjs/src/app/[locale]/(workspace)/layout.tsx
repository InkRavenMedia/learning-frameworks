import { getTranslations } from "next-intl/server";

import Footer from "@/components/footer/Footer/footer.component";
import { Link } from "@/i18n/navigation";

export default async function WorkspaceLayout({
  children,
}: LayoutProps<"/[locale]">) {
  const t = await getTranslations();

  return (
    <div className="app">
      <header>
        <nav aria-label={t("Workspace.navigation")}>
          <ul className="workspace-links">
            <li>
              <Link href="/chat">{t("Workspace.chat")}</Link>
            </li>
            <li>
              <Link href="/knowledge">{t("Knowledge.title")}</Link>
            </li>
            <li>
              <Link href="/mcp">{t("Workspace.mcp")}</Link>
            </li>
            <li>
              <Link href="/activity">{t("Workspace.activity")}</Link>
            </li>
          </ul>
        </nav>
      </header>
      <main>{children}</main>
      <Footer />
    </div>
  );
}
