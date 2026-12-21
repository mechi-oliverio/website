"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import type { SiteImage } from "@/content/images";
import styles from "./Slideshow.module.css";

type Props = {
  images: SiteImage[];
  /** Alt text; each slide gets "<label>, n de total". */
  label: string;
  /** Milliseconds each slide stays on screen. */
  interval?: number;
  /** Milliseconds of the crossfade. */
  fade?: number;
  sizes: string;
  className?: string;
};

/** Full-bleed photos that crossfade on their own. The first one is preloaded. */
export function Slideshow({ images, label, interval = 4000, fade = 900, sizes, className }: Props) {
  const count = images.length;
  const [index, setIndex] = useState(0);
  // Each slide is mounted just before it is shown, so only the first photo
  // competes with the rest of the page on load.
  const [mounted, setMounted] = useState(1);

  useEffect(() => {
    if (count < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const preload = window.setTimeout(() => setMounted((m) => Math.max(m, Math.min(index + 2, count))), 600);
    const next = window.setTimeout(() => setIndex((i) => (i + 1) % count), interval);
    return () => {
      window.clearTimeout(preload);
      window.clearTimeout(next);
    };
  }, [index, count, interval]);

  return (
    <div className={`${styles.root} ${className ?? ""}`} style={{ "--fade": `${fade}ms` } as CSSProperties}>
      {images.slice(0, mounted).map((image, i) => (
        <Image
          key={image.src}
          src={image.src}
          alt={`${label}, ${i + 1} de ${count}`}
          fill
          sizes={sizes}
          preload={i === 0}
          className={styles.slide}
          style={image.focus ? { objectPosition: image.focus } : undefined}
          data-active={i === index}
          aria-hidden={i !== index}
        />
      ))}
    </div>
  );
}
