import type { Metadata } from "next";
import Footer from "@/components/Footer/Footer";
import Gallery from "@/components/Photographs/Gallery";
import SiteHeader from "@/components/SiteHeader/SiteHeader";

export const metadata: Metadata = {
  title: "Photographs",
  description: "Small place to share some of my favourite photographs.",
};

export default function PhotographsPage() {
  return (
    <div className="page">
      <SiteHeader current="Photographs" />
      <Gallery />
      <Footer />
    </div>
  );
}
