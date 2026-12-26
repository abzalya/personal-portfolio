import type { Metadata } from "next";
import Footer from "@/components/Footer/Footer";
import OpenPhotograph from "@/components/Photographs/OpenPhotograph";
import SiteHeader from "@/components/SiteHeader/SiteHeader";
import { PHOTOGRAPHS, idOf, nameOf } from "@/lib/photographs";

interface PhotographPageProps {
  params: Promise<{ id: string }>;
}

// An address that is not in content/photographs.json gives "not found".
export const dynamicParams = false;

export function generateStaticParams() {
  return PHOTOGRAPHS.map((photo) => ({ id: idOf(photo) }));
}

export async function generateMetadata({
  params,
}: PhotographPageProps): Promise<Metadata> {
  const { id } = await params;
  const photo = PHOTOGRAPHS.find((p) => idOf(p) === id);
  return photo ? { title: nameOf(photo), description: photo.alt } : {};
}

export default async function PhotographPage({ params }: PhotographPageProps) {
  const { id } = await params;
  return (
    <div className="page">
      <SiteHeader current="Photographs" />
      <OpenPhotograph id={id} />
      <Footer />
    </div>
  );
}
