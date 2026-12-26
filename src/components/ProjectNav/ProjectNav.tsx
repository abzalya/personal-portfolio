import Link from "next/link";
import type { Project } from "@/lib/types";

interface ProjectNavProps {
  prev: Project | null;
  next: Project | null;
}

export default function ProjectNav({ prev, next }: ProjectNavProps) {
  return (
    <nav className="button-row" aria-label="Photo projects">
      <Link href="/photography/projects" className="button">
        All projects
      </Link>
      {prev && (
        <Link href={`/photography/projects/${prev.slug}`} className="button">
          Previous: {prev.title}
        </Link>
      )}
      {next && (
        <Link href={`/photography/projects/${next.slug}`} className="button">
          Next: {next.title}
        </Link>
      )}
    </nav>
  );
}
