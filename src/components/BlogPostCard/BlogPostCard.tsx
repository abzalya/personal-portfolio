import Link from "next/link";
import type { BlogPost } from "@/lib/types";
import PostDate from "@/components/PostDate/PostDate";

export default function BlogPostCard({ post }: { post: BlogPost }) {
  return (
    <article>
      <h2>
        <Link href={`/photography/blog/${post.slug}`}>{post.title}</Link>
      </h2>
      <PostDate date={post.date} />
      <p>{post.excerpt}</p>
    </article>
  );
}
