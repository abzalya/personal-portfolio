import Link from "next/link";
import type { BlogPost } from "@/lib/types";
import styles from "./BlogPostCard.module.css";

export default function BlogPostCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/photography/blog/${post.slug}`} className={styles.card}>
      <time className={styles.date}>
        {new Date(post.date).toLocaleDateString("en-GB", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </time>
      <h2 className={styles.title}>{post.title}</h2>
      <p className={styles.excerpt}>{post.excerpt}</p>
    </Link>
  );
}
