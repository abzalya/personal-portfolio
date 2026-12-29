import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import site from "../../../../../content/site.json";
import { getBlogPosts, getBlogPostBySlug } from "@/lib/content";
import PostDate from "@/components/PostDate/PostDate";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

// An address without a file gives "not found". So does every address while the switch in content/site.json is off.
export const dynamicParams = false;

export function generateStaticParams() {
  if (!site.show.blog) return [];
  const posts = getBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const post = getBlogPostBySlug((await params).slug);
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  return (
    <main className="panel article">
      <h1>{post.title}</h1>
      <PostDate date={post.date} />
      <MDXRemote source={post.content} />
    </main>
  );
}
