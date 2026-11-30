import Footer from "@/components/footer/Footer/footer.component";
import Header from "@/components/header/Header/header.component";

export default function WorkspaceLayout({
  children,
}: LayoutProps<"/[locale]">) {
  return (
    <div className="app">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
