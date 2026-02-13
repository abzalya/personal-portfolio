import InstagramIcon from "@/components/InstagramIcon/InstagramIcon";
import styles from "./page.module.css";

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <div className={styles.left}>
          <h1 className={styles.title}>Contact</h1>
          <p className={styles.text}>Thanks for stopping by.</p>
        </div>
        <div className={styles.right}>
          <p className={styles.label}>WIP</p>
          <a href="mailto:aamirbay@me.com" className={styles.email}>
            aamirbay@me.com
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.instagram}
            aria-label="Instagram"
          >
            <InstagramIcon size={24} />
          </a>
        </div>
      </div>
    </div>
  );
}
