import InstagramIcon from "@/components/InstagramIcon/InstagramIcon";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles.name}>ABZAL AMIRBAY</span>
      <a
        href="#"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.icon}
        aria-label="Instagram"
      >
        <InstagramIcon />
      </a>
    </footer>
  );
}
