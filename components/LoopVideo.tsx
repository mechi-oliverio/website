"use client";

import { useEffect, useRef } from "react";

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
 *
 * The source is set and played straight on the element, not through React
 * state: play() has to come after the src is there, and mobile Safari only
 * autoplays a video it already sees as muted and inline.
 */
export function LoopVideo({ src, poster, width, height, label, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // React does not write `muted` as an attribute; iOS checks the attribute.
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");

    const play = () => {
      if (!video.getAttribute("src")) {
        video.src = src;
        video.load();
      }
      video.play().catch(() => {
        // Blocked (for example by iOS Low Power Mode): start on the next tap.
        const start = () => video.play().catch(() => {});
        window.addEventListener("touchend", start, { once: true, passive: true });
        window.addEventListener("click", start, { once: true });
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? play() : video.pause()),
      { rootMargin: "200px 0px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [src]);

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      width={width}
      height={height}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
    />
  );
}
