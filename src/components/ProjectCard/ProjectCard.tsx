import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/lib/types";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/photography/projects/${project.slug}`}
      className={styles.card}
    >
      <div className={styles.imageWrapper}>
        <Image
          src={project.thumbnail}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      <h2 className={styles.title}>{project.title}</h2>
    </Link>
  );
}
