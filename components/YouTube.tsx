"use client";

import LiteYouTubeEmbed from "react-lite-youtube-embed";
import "react-lite-youtube-embed/dist/LiteYouTubeEmbed.css";

/**
 * YouTube player that shows only a thumbnail until the visitor clicks play,
 * so YouTube's player (~1 MB of scripts) never slows down the page load.
 */
export function YouTube({ id, title }: { id: string; title: string }) {
  return (
    <LiteYouTubeEmbed
      id={id}
      title={title}
      poster="maxresdefault"
      webp
      lazyLoad
      noCookie
      params="rel=0"
      announce="Reproducir"
    />
  );
}
