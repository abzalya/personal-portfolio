import list from "../../content/photographs.json";

export interface Photograph {
  file: string;
  name: string;
  place: string;
  year: string;
  takenOn: string;
  camera: string;
  subject: string;
  blackAndWhite: boolean;
  alt: string;
  width: number;
  height: number;
}

export const PHOTOGRAPHS: Photograph[] = list;

// The address of a photograph is its file name without the ending.
export function idOf(photo: Photograph) {
  return photo.file.replace(/\.[^.]+$/, "");
}

export function nameOf(photo: Photograph) {
  return photo.name || idOf(photo);
}

const ALL = { id: "all", label: "All", has: (_: Photograph) => true };

// A tab with fewer than three photographs is not shown.
export const TABS = [
  ALL,
  ...[
    { id: "film", label: "Film", has: (p: Photograph) => p.takenOn === "film" },
    { id: "digital", label: "Digital", has: (p: Photograph) => p.takenOn === "digital" },
    { id: "black-and-white", label: "Black and white", has: (p: Photograph) => p.blackAndWhite },
    { id: "mountains", label: "Mountains", has: (p: Photograph) => p.subject === "mountains" },
    { id: "city", label: "City", has: (p: Photograph) => p.subject === "city" },
  ].filter((tab) => PHOTOGRAPHS.filter(tab.has).length >= 3),
];

export function tabOf(show: string | null) {
  return TABS.find((tab) => tab.id === show) ?? ALL;
}

export function addressOf(photo: Photograph | null, show: string) {
  const path = photo ? `/photographs/${idOf(photo)}` : "/photographs";
  return show === "all" ? path : `${path}?show=${show}`;
}
