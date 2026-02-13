import Image from "next/image";
import type { ProjectImage } from "@/lib/types";
import styles from "./ImageGrid.module.css";

interface ImageGridProps {
  images: ProjectImage[];
  columns?: 2 | 3;
}

export default function ImageGrid({ images, columns = 3 }: ImageGridProps) {
  return (
    <div
      className={styles.grid}
      style={{ "--columns": columns } as React.CSSProperties}
    >
      {images.map((img) => (
        <div key={img.src} className={styles.cell}>
          <Image
            src={img.src}
            alt={img.alt}
            fill
            sizes={
              columns === 3
                ? "(max-width: 768px) 100vw, 33vw"
                : "(max-width: 768px) 100vw, 50vw"
            }
          />
        </div>
      ))}
    </div>
  );
}
