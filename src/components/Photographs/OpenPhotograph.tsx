"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import {
  PHOTOGRAPHS,
  type Photograph,
  addressOf,
  idOf,
  nameOf,
  tabOf,
} from "@/lib/photographs";
import PhotographTabs from "./PhotographTabs";

const TALLEST = 720;

export default function OpenPhotograph({ id }: { id: string }) {
  return (
    <Suspense fallback={<Details id={id} show={null} />}>
      <DetailsFromAddress id={id} />
    </Suspense>
  );
}

function DetailsFromAddress({ id }: { id: string }) {
  return <Details id={id} show={useSearchParams().get("show")} />;
}

function Details({ id, show }: { id: string; show: string | null }) {
  const photo = PHOTOGRAPHS.find((p) => idOf(p) === id) as Photograph;
  const tab = tabOf(tabOf(show).has(photo) ? show : null);
  const photos = PHOTOGRAPHS.filter(tab.has);
  const next = photos[(photos.indexOf(photo) + 1) % photos.length];
  const rows = [
    { name: "Taken on", value: photo.takenOn },
    { name: "Place", value: photo.place },
    { name: "Year", value: photo.year },
    { name: "Camera", value: photo.camera },
  ];

  return (
    <>
      <PhotographTabs show={tab.id} />
      <main className="panel">
        <h1>{nameOf(photo)}</h1>
        <div className="columns">
          <div className="main photo">
            <figure
              className="figure"
              style={{ maxWidth: (TALLEST * photo.width) / photo.height }}
            >
              <img
                src={`/photographs/full/${photo.file}`}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
              />
            </figure>
          </div>
          <div className="side">
            <table className="wikitable">
              <tbody>
                {rows.map((row) => (
                  <tr key={row.name}>
                    <th scope="row">{row.name}</th>
                    <td>{row.value || "Not noted yet"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {/* Next replaces the address, so one step back always returns to the grid. */}
            <div className="button-row">
              <Link href={addressOf(null, tab.id)} className="button">
                All photographs
              </Link>
              <Link href={addressOf(next, tab.id)} replace className="button">
                Next
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
