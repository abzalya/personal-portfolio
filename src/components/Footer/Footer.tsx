import site from "../../../content/site.json";
import PageLink from "@/components/PageLink/PageLink";

// The pages about photography that are not in the main navigation. Nothing shows if all of them are off.
export default function Footer() {
  const links = [
    { name: "Photo projects", to: "photo-projects", on: site.show.photoProjects },
    { name: "Blog", to: "blog", on: site.show.blog },
    { name: "Instagram", to: "instagram", on: site.instagram !== "" },
  ].filter((link) => link.on);
  if (links.length === 0) return null;

  return (
    <footer className="note foot">
      Also here:{" "}
      {links.map((link, i) => (
        <span key={link.to}>
          {i > 0 && ", "}
          <PageLink to={link.to}>{link.name}</PageLink>
        </span>
      ))}
    </footer>
  );
}
