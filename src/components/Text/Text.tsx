import PageLink from "@/components/PageLink/PageLink";

// Shows one line from a content file. It knows **bold** and [words](target).
export default function Text({ children }: { children: string }) {
  return children.split(/(\*\*.+?\*\*|\[.+?\]\(.+?\))/).map((part, i) => {
    const link = part.match(/^\[(.+?)\]\((.+?)\)$/);
    if (link) {
      return (
        <PageLink key={i} to={link[2]}>
          {link[1]}
        </PageLink>
      );
    }
    return part.startsWith("**") ? <b key={i}>{part.slice(2, -2)}</b> : part;
  });
}
