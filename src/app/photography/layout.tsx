import PhotographyNav from "@/components/PhotographyNav/PhotographyNav";
import Footer from "@/components/Footer/Footer";

export default function PhotographyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <PhotographyNav />
      <main>{children}</main>
      <Footer />
    </>
  );
}
