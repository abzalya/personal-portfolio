import site from "../../../content/site.json";
import PageLink from "@/components/PageLink/PageLink";

// The pages about photography that are not in the main navigation.
export default function Footer() {
  return (
    <footer className="note foot">
      Also here: <PageLink to="photo-projects">Photo projects</PageLink>,{" "}
      <PageLink to="blog">Blog</PageLink>,{" "}
      <PageLink to="contact">Contact</PageLink>
      {site.instagram && (
        <>
          , <PageLink to="instagram">Instagram</PageLink>
        </>
      )}
    </footer>
  );
}
