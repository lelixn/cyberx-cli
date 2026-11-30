import Navbar from "@/components/layout/Navbar";
import DocsSidebar from "@/components/docs/DocsSidebar";
import DocsSearch from "@/components/docs/DocsSearch";
import BackgroundEffects from "@/components/background/BackgroundEffects";

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <BackgroundEffects />
      <Navbar />
      <div
        className="cx-docs-layout"
        style={{ position: "relative", zIndex: 1, paddingTop: "24px" }}
      >
        <div>
          <DocsSearch />
          <DocsSidebar />
        </div>
        <main className="cx-docs-content">{children}</main>
      </div>
    </>
  );
}
