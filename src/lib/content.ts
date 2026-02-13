import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type {
  Project,
  ProjectWithContent,
  BlogPost,
  BlogPostWithContent,
  CvData,
} from "./types";

const CONTENT_DIR = path.join(process.cwd(), "content");

export function getProjects(): Project[] {
  const dir = path.join(CONTENT_DIR, "photography", "projects");
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"));

  return files
    .map((filename) => {
      const raw = fs.readFileSync(path.join(dir, filename), "utf-8");
      const { data } = matter(raw);
      return {
        slug: filename.replace(".mdx", ""),
        title: data.title,
        description: data.description,
        thumbnail: data.thumbnail,
        heroImage: data.heroImage,
        images: data.images ?? [],
        order: data.order ?? 0,
      } as Project;
    })
    .sort((a, b) => a.order - b.order);
}

export function getProjectBySlug(slug: string): ProjectWithContent {
  const filePath = path.join(
    CONTENT_DIR,
    "photography",
    "projects",
    `${slug}.mdx`
  );
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return {
    slug,
    title: data.title,
    description: data.description,
    thumbnail: data.thumbnail,
    heroImage: data.heroImage,
    images: data.images ?? [],
    order: data.order ?? 0,
    content,
  } as ProjectWithContent;
}

export function getBlogPosts(): BlogPost[] {
  const dir = path.join(CONTENT_DIR, "blog");
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"));

  return files
    .map((filename) => {
      const raw = fs.readFileSync(path.join(dir, filename), "utf-8");
      const { data } = matter(raw);
      return {
        slug: filename.replace(".mdx", ""),
        title: data.title,
        date: data.date,
        excerpt: data.excerpt,
        coverImage: data.coverImage,
      } as BlogPost;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getBlogPostBySlug(slug: string): BlogPostWithContent {
  const filePath = path.join(CONTENT_DIR, "blog", `${slug}.mdx`);
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return {
    slug,
    title: data.title,
    date: data.date,
    excerpt: data.excerpt,
    coverImage: data.coverImage,
    content,
  } as BlogPostWithContent;
}

export function getCvData(): CvData {
  const filePath = path.join(CONTENT_DIR, "coding", "cv.json");
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as CvData;
}
