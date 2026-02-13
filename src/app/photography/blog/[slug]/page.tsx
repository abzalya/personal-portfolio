import { MDXRemote } from "next-mdx-remote/rsc";
import { getBlogPosts, getBlogPostBySlug } from "@/lib/content";
import styles from "./page.module.css";

export function generateStaticParams() {
  const posts = getBlogPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  return (
    <article className={styles.page}>
      <header className={styles.header}>
        <time className={styles.date}>
          {new Date(post.date).toLocaleDateString("en-GB", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </time>
        <h1 className={styles.title}>{post.title}</h1>
      </header>
      <div className={styles.content}>
        <MDXRemote source={post.content} />
      </div>
    </article>
  );
}
