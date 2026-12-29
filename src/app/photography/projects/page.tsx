import type { Metadata } from "next";
import { notFound } from "next/navigation";
import site from "../../../../content/site.json";
import { getProjects } from "@/lib/content";
import ProjectCard from "@/components/ProjectCard/ProjectCard";

export const metadata: Metadata = { title: "Photo projects" };

export default function ProjectsPage() {
  if (!site.show.photoProjects) notFound();
  const projects = getProjects();

  return (
    <main className="panel">
      <h1>Photo projects</h1>
      <div className="gallery">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </main>
  );
}
