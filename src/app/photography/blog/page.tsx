import type { Metadata } from "next";
import { notFound } from "next/navigation";
import site from "../../../../content/site.json";
import { getBlogPosts } from "@/lib/content";
import BlogPostCard from "@/components/BlogPostCard/BlogPostCard";

export const metadata: Metadata = { title: "Blog" };

export default function BlogPage() {
  if (!site.show.blog) notFound();
  const posts = getBlogPosts();

  return (
    <main className="panel">
      <h1>Blog</h1>
      {posts.map((post) => (
        <BlogPostCard key={post.slug} post={post} />
      ))}
    </main>
  );
}
