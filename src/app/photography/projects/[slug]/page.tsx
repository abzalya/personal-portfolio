import type { Metadata } from "next";
import Image from "next/image";
import site from "../../../../../content/site.json";
import { getProjects, getProjectBySlug } from "@/lib/content";
import ImageGrid from "@/components/ImageGrid/ImageGrid";
import ProjectNav from "@/components/ProjectNav/ProjectNav";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

// An address without a file gives "not found". So does every address while the switch in content/site.json is off.
export const dynamicParams = false;

export function generateStaticParams() {
  if (!site.show.photoProjects) return [];
  const projects = getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  return { title: getProjectBySlug((await params).slug).title };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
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
    <main className="panel">
      <h1>{project.title}</h1>
      {project.placeholder ? (
        <p>
          <b>This project has no photographs yet.</b> The grey boxes hold their
          places.
        </p>
      ) : (
        <p>{project.description}</p>
      )}
      <figure className="figure">
        <Image
          src={project.heroImage}
          alt={project.title}
          width={1600}
          height={900}
          priority
        />
      </figure>
      {project.images.length > 0 && <ImageGrid images={project.images} />}
      <ProjectNav prev={prev} next={next} />
    </main>
  );
}
