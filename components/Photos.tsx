"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useRef, useState } from "react";
import type { SiteImage } from "@/content/images";
import styles from "./Photos.module.css";

// The viewer (and its CSS) is only downloaded the first time a photo is opened.
const PhotoViewer = dynamic(() => import("./PhotoViewer"), { ssr: false });

type Props = {
  images: SiteImage[];
  /** Alt text; each photo gets "<label>, n de total". */
  label: string;
  /** "grid": masonry columns. "strip": one row that scrolls sideways. */
  layout: "grid" | "strip";
  /** Grid only: how many photos to show before "Ver más". The rest load on click. */
  initial?: number;
};

/** Photos that open full screen on click. */
export function Photos({ images, label, layout, initial = images.length }: Props) {
  const [openAt, setOpenAt] = useState(-1);
  const [showAll, setShowAll] = useState(false);
  const alt = (n: number) => `${label}, ${n} de ${images.length}`;
  const listRef = useRef<HTMLUListElement>(null);
  const collapsible = layout === "grid" && initial < images.length;
  const visible = collapsible && !showAll ? images.slice(0, initial) : images;

  const toggle = () => {
    if (showAll) {
      // Back to the top of the photos, so closing doesn't leave the visitor
      // far down the page.
      listRef.current?.scrollIntoView({ block: "start" });
    }
    setShowAll(!showAll);
  };

  return (
    <>
      <ul ref={listRef} className={styles[layout]}>
        {visible.map((image, i) => (
          <li key={image.src} className={styles.item}>
            <button type="button" className={styles.button} onClick={() => setOpenAt(i)}>
              <Image
                src={image.src}
                alt={alt(i + 1)}
                width={image.width}
                height={image.height}
                sizes={
                  layout === "grid"
                    ? "(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 380px"
                    : `${Math.round((360 * image.width) / image.height)}px`
                }
                className={styles.image}
              />
            </button>
          </li>
        ))}
      </ul>

      {collapsible && (
        <div className={styles.more}>
          <button type="button" aria-expanded={showAll} onClick={toggle}>
            {showAll ? "Ver menos" : "Ver más"}
          </button>
        </div>
      )}

      {openAt >= 0 && (
        <PhotoViewer images={images} index={openAt} alt={alt} onClose={() => setOpenAt(-1)} />
      )}
    </>
  );
}
