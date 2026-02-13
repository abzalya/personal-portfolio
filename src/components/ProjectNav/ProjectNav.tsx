import Link from "next/link";
import type { Project } from "@/lib/types";
import styles from "./ProjectNav.module.css";

interface ProjectNavProps {
  prev: Project | null;
  next: Project | null;
}

export default function ProjectNav({ prev, next }: ProjectNavProps) {
  return (
    <nav className={styles.nav}>
      {prev ? (
        <Link
          href={`/photography/projects/${prev.slug}`}
          className={styles.link}
        >
          <span className={styles.arrow}>&larr;</span>
          <span>{prev.title}</span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link
          href={`/photography/projects/${next.slug}`}
          className={`${styles.link} ${styles.next}`}
        >
          <span>{next.title}</span>
          <span className={styles.arrow}>&rarr;</span>
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
