import Image from "next/image";
import type { ProjectImage } from "@/lib/types";

export default function ImageGrid({ images }: { images: ProjectImage[] }) {
  return (
    <div className="gallery">
      {images.map((img) => (
        <figure key={img.src} className="figure">
          <Image src={img.src} alt={img.alt} width={800} height={533} />
          <figcaption>{img.alt}</figcaption>
        </figure>
      ))}
    </div>
  );
}
