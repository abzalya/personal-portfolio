import Image from "next/image";
import { getProjects, getProjectBySlug } from "@/lib/content";
import ImageGrid from "@/components/ImageGrid/ImageGrid";
import ProjectNav from "@/components/ProjectNav/ProjectNav";
import styles from "./page.module.css";

export function generateStaticParams() {
  const projects = getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const allProjects = getProjects();
  const currentIndex = allProjects.findIndex((p) => p.slug === slug);
  const prev = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const next =
    currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : null;

  return (
    <article>
      <div className={styles.hero}>
        <Image
          src={project.heroImage}
          alt={project.title}
          fill
          priority
          sizes="100vw"
        />
      </div>

      <div className={styles.content}>
        <h1 className={styles.title}>&ldquo;{project.title}&rdquo;</h1>
        <p className={styles.description}>{project.description}</p>

        {project.images.length > 0 && (
          <div className={styles.gallery}>
            <ImageGrid images={project.images} columns={3} />
          </div>
        )}

        <ProjectNav prev={prev} next={next} />
      </div>
    </article>
  );
}
