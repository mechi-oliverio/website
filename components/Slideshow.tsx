"use client";

import Image from "next/image";
import { useCallback, useEffect, useState, type CSSProperties } from "react";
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
  fit?: "cover" | "contain";
  sizes: string;
  /** Load the first slide eagerly (use it for the slide above the fold). */
  preloadFirst?: boolean;
  /** Show previous/next buttons and a counter. */
  controls?: boolean;
  className?: string;
  style?: CSSProperties;
};

export function Slideshow({
  images,
  label,
  interval = 4000,
  fade = 900,
  fit = "cover",
  sizes,
  preloadFirst = false,
  controls = false,
  className,
  style,
}: Props) {
  const count = images.length;
  const [index, setIndex] = useState(0);
  // Slides are mounted the first time they are about to be shown, so the
  // page doesn't download every image up front.
  const [mounted, setMounted] = useState<Set<number>>(() => new Set([0, 1 % count]));
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const goTo = useCallback(
    (next: number) => {
      const i = (next + count) % count;
      setIndex(i);
      setMounted((prev) => {
        const ahead = (i + 1) % count;
        if (prev.has(i) && prev.has(ahead)) return prev;
        return new Set(prev).add(i).add(ahead);
      });
    },
    [count],
  );

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion || count < 2) return;
    const id = window.setTimeout(() => goTo(index + 1), interval);
    return () => window.clearTimeout(id);
  }, [index, paused, reducedMotion, count, interval, goTo]);

  return (
    <div
      className={`${styles.root} ${className ?? ""}`}
      style={{ ...style, "--fade": `${fade}ms` } as CSSProperties}
      onMouseEnter={controls ? () => setPaused(true) : undefined}
      onMouseLeave={controls ? () => setPaused(false) : undefined}
      onFocus={controls ? () => setPaused(true) : undefined}
      onBlur={controls ? () => setPaused(false) : undefined}
      aria-roledescription="carrusel"
    >
      {images.map((image, i) =>
        mounted.has(i) ? (
          <Image
            key={image.src}
            src={image.src}
            alt={`${label}, ${i + 1} de ${count}`}
            fill
            sizes={sizes}
            preload={preloadFirst && i === 0}
            loading={i === 0 && preloadFirst ? "eager" : undefined}
            className={styles.slide}
            style={{ objectFit: fit }}
            data-active={i === index}
            aria-hidden={i !== index}
          />
        ) : null,
      )}

      {controls && count > 1 && (
        <div className={styles.controls}>
          <button type="button" onClick={() => goTo(index - 1)} aria-label="Foto anterior">
            ‹
          </button>
          <span aria-live="polite">
            {index + 1} / {count}
          </span>
          <button type="button" onClick={() => goTo(index + 1)} aria-label="Foto siguiente">
            ›
          </button>
        </div>
      )}
    </div>
  );
}
