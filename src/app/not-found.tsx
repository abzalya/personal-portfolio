import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader/SiteHeader";

export const metadata: Metadata = { title: "No such page" };

export default function NotFound() {
  return (
    <div className="page">
      <SiteHeader />
      <main className="panel">
        <h1>No such page</h1>
        <p>
          Nothing is at this address. The <Link href="/">home page</Link> lists
          what there is.
        </p>
      </main>
    </div>
  );
}
