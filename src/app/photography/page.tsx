import Image from "next/image";
import ImageGrid from "@/components/ImageGrid/ImageGrid";
import styles from "./page.module.css";

const galleryImages = [
  { src: "/images/photography/gallery/01.jpg", alt: "Gallery image 1" },
  { src: "/images/photography/gallery/02.jpg", alt: "Gallery image 2" },
  { src: "/images/photography/gallery/03.jpg", alt: "Gallery image 3" },
  { src: "/images/photography/gallery/04.jpg", alt: "Gallery image 4" },
  { src: "/images/photography/gallery/05.jpg", alt: "Gallery image 5" },
  { src: "/images/photography/gallery/06.jpg", alt: "Gallery image 6" },
  { src: "/images/photography/gallery/000092750021.png", alt: "Gallery image 7" },
];

export default function PhotographyHome() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <p className={styles.tagline}>
            Small place to share some of my favourite photographs.
          </p>
        </div>
        <div className={styles.heroImage}>
          <Image
            src="/images/photography/hero.jpg"
            alt="Featured photograph"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </section>

      <section className={styles.gallery}>
        <h2 className={styles.galleryTitle}>Gallery</h2>
        <ImageGrid images={galleryImages} columns={3} />
      </section>
    </div>
  );
}
