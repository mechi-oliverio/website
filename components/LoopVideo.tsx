"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  poster: string;
  width: number;
  height: number;
  label: string;
  className?: string;
};

/**
 * A silent looping video (it replaces a GIF). Only the poster loads with the
 * page; the video itself is downloaded when it gets near the screen, and it
 * pauses when it leaves. People who prefer reduced motion see the poster.
 */
export function LoopVideo({ src, poster, width, height, label, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoad(true);
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      src={load ? src : undefined}
      poster={poster}
      width={width}
      height={height}
      muted
      loop
      playsInline
      autoPlay={load}
      preload="none"
      aria-label={label}
    />
  );
}
