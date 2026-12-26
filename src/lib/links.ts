import site from "../../content/site.json";

const inDev = process.env.NODE_ENV === "development";
const chess = process.env.CHESS_URL || (inDev ? "http://localhost:3001" : "");
const fpl = process.env.FPL_URL || (inDev ? "http://localhost:3002" : "");

// The names that content files can use as a link target. An empty address gives the words without a link.
export const LINKS: Record<string, string> = {
  home: "/",
  projects: "/#projects",
  photographs: "/photographs",
  cv: "/cv",
  "photo-projects": "/photography/projects",
  blog: "/photography/blog",
  contact: "/photography/contact",
  nomad: chess && `${chess}/play?opponent=nomad`,
  echo: chess && `${chess}/play?opponent=echo`,
  fpl,
  source: `${site.github}/personal-portfolio`,
  github: site.github,
  linkedin: site.linkedin,
  instagram: site.instagram,
  email: site.email && `mailto:${site.email}`,
};
