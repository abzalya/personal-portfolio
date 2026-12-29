import site from "../../content/site.json";

const inDev = process.env.NODE_ENV === "development";
const chess = address(process.env.CHESS_URL, "http://localhost:3001", site.chess);
const fpl = address(process.env.FPL_URL, "http://localhost:3002", site.fpl);

function address(value: string | undefined, inDevelopment: string, published: string) {
  return (value || (inDev ? inDevelopment : published)).replace(/\/+$/, "");
}

// The names that content files can use as a link target. An empty address gives the words without a link.
export const LINKS: Record<string, string> = {
  home: "/",
  projects: "/#projects",
  photographs: "/photographs",
  cv: "/cv",
  "photo-projects": site.show.photoProjects ? "/photography/projects" : "",
  blog: site.show.blog ? "/photography/blog" : "",
  nomad: chess && `${chess}/?opponent=nomad`,
  echo: chess && `${chess}/?opponent=echo`,
  fpl,
  source: `${site.github}/personal-portfolio`,
  github: site.github,
  linkedin: site.linkedin,
  instagram: site.instagram,
  email: site.email && `mailto:${site.email}`,
};
