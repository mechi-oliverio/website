"use client";

import LiteYouTubeEmbed from "react-lite-youtube-embed";
import "react-lite-youtube-embed/dist/LiteYouTubeEmbed.css";

/** YouTube player that only loads YouTube's iframe when the visitor clicks play. */
export function YouTube({ id, title }: { id: string; title: string }) {
  return (
    <LiteYouTubeEmbed
      id={id}
      title={title}
      poster="maxresdefault"
      webp
      noCookie
      params="rel=0"
      announce="Reproducir"
    />
  );
}
