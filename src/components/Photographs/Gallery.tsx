"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { PHOTOGRAPHS, addressOf, idOf, nameOf, tabOf } from "@/lib/photographs";
import PhotographTabs from "./PhotographTabs";

// The open tab is in the address (?show=film), so the back button finds it again.
export default function Gallery() {
  return (
    <Suspense fallback={<Grid show={null} />}>
      <GridFromAddress />
    </Suspense>
  );
}

function GridFromAddress() {
  return <Grid show={useSearchParams().get("show")} />;
}

function Grid({ show }: { show: string | null }) {
  const tab = tabOf(show);
  const photos = PHOTOGRAPHS.filter(tab.has);
  const one = photos.length === 1;

  return (
    <>
      <PhotographTabs show={tab.id} />
      <main className="panel">
        <h1>Photographs</h1>
        <p aria-live="polite">
          {photos.length === 0
            ? "No photographs here yet."
            : `${photos.length} ${one ? "file" : "files"} in this category. Click ${one ? "it" : "one"} for the full size and its details.`}
        </p>
        <div className="gallery">
          {photos.map((photo) => (
            <Link
              key={photo.file}
              href={addressOf(photo, tab.id)}
              id={idOf(photo)}
              className="tile"
            >
              <span className="tile-frame">
                <img
                  src={`/photographs/small/${photo.file}`}
                  alt={photo.alt}
                  width={400}
                  height={Math.round((400 * photo.height) / photo.width)}
                  loading="lazy"
                />
              </span>
              <span>
                <span className="tile-name">{nameOf(photo)}</span>
                <br />
                {[photo.place, photo.year].filter(Boolean).join(", ")}
              </span>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}
