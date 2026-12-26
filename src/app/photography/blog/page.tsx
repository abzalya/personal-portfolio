import type { Metadata } from "next";
import { getBlogPosts } from "@/lib/content";
import BlogPostCard from "@/components/BlogPostCard/BlogPostCard";

export const metadata: Metadata = { title: "Blog" };

export default function BlogPage() {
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
