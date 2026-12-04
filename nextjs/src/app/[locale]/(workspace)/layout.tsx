import Footer from "@/components/footer/Footer/footer.component";
import Header from "@/components/header/Header/header.component";
import WorkspaceModalHost from "@/components/modals/WorkspaceModal/workspace-modal-host.component";

export default function WorkspaceLayout({
  children,
}: LayoutProps<"/[locale]">) {
  return (
    <WorkspaceModalHost>
      <div className="app">
        <Header />
        <main>{children}</main>
        <Footer />
      </div>
    </WorkspaceModalHost>
  );
}
