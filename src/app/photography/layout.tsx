import Footer from "@/components/Footer/Footer";
import SiteHeader from "@/components/SiteHeader/SiteHeader";

export default function PhotographyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="page">
      <SiteHeader />
      {children}
      <Footer />
    </div>
  );
}
