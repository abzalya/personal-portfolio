import Link from "next/link";
import styles from "./page.module.css";

export default function LandingPage() {
  return (
    <main className={styles.landing}>
      <Link href="/photography" className={styles.half}>
        <span className={styles.label}>Photography</span>
      </Link>
      <Link href="/coding" className={styles.half}>
        <span className={styles.label}>Code</span>
      </Link>
      <h1 className={styles.name}>Abzal Amirbay</h1>
    </main>
  );
}
