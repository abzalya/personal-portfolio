import { getProjects } from "@/lib/content";
import ProjectCard from "@/components/ProjectCard/ProjectCard";
import styles from "./page.module.css";

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <div className={styles.page}>
      <div className={styles.grid}>
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
