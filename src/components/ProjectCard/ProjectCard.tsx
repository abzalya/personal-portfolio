import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/types";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/photography/projects/${project.slug}`} className="tile">
      <span className="tile-frame">
        <Image src={project.thumbnail} alt="" width={400} height={300} />
      </span>
      <span>
        <span className="tile-name">{project.title}</span>
        <br />
        {project.placeholder ? "No photographs yet" : project.description}
      </span>
    </Link>
  );
}
