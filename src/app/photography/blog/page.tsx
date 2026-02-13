import { getBlogPosts } from "@/lib/content";
import BlogPostCard from "@/components/BlogPostCard/BlogPostCard";
import styles from "./page.module.css";

export default function BlogPage() {
  const posts = getBlogPosts();

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Blog</h1>
      <div className={styles.list}>
        {posts.map((post) => (
          <BlogPostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
