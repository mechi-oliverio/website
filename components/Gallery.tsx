"use client";

import Image from "next/image";
import { useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import type { SiteImage } from "@/content/images";
import styles from "./Gallery.module.css";

/**
 * Masonry grid of photos; clicking one opens it full screen.
 * `label` is the alt text: each photo gets "<label>, n de total".
 */
export function Gallery({ images, label }: { images: SiteImage[]; label: string }) {
  const alt = (n: number) => `${label}, ${n} de ${images.length}`;
  const [openAt, setOpenAt] = useState(-1);

  return (
    <>
      <ul className={styles.grid}>
        {images.map((image, i) => (
          <li key={image.src} className={styles.item}>
            <button type="button" className={styles.button} onClick={() => setOpenAt(i)}>
              <Image
                src={image.src}
                alt={alt(i + 1)}
                width={image.width}
                height={image.height}
                sizes="(max-width: 600px) 50vw, (max-width: 1024px) 33vw, 400px"
                className={styles.image}
              />
            </button>
          </li>
        ))}
      </ul>

      <Lightbox
        open={openAt >= 0}
        index={Math.max(openAt, 0)}
        close={() => setOpenAt(-1)}
        slides={images.map((image, i) => ({
          src: image.src,
          width: image.width,
          height: image.height,
          alt: alt(i + 1),
        }))}
        controller={{ closeOnBackdropClick: true }}
      />
    </>
  );
}
