import Link from "next/link";
import InstagramIcon from "@/components/InstagramIcon/InstagramIcon";
import styles from "./PhotographyNav.module.css";

export default function PhotographyNav() {
  return (
    <header className={styles.header}>
      <Link href="/photography" className={styles.name}>
        Abzal Amirbay
      </Link>
      <nav className={styles.nav}>
        <Link href="/photography/projects" className={styles.link}>
          Projects
        </Link>
        <Link href="/photography/blog" className={styles.link}>
          Blog
        </Link>
        <Link href="/photography/contact" className={styles.link}>
          Contact
        </Link>
        <a
          href="#"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
          aria-label="Instagram"
        >
          <InstagramIcon />
        </a>
      </nav>
    </header>
  );
}
