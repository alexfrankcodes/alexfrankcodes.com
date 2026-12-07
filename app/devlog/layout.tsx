import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function DevlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex min-h-svh max-w-column flex-col px-6">
      <Header />
      <main id="content" className="flex-1 pt-12 sm:pt-16">{children}</main>
      <Footer />
    </div>
  );
}
