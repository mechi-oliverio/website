"use client";

import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import type { SiteImage } from "@/content/images";

/** Full-screen photo viewer. Loaded on demand by Photos (see next/dynamic there). */
export default function PhotoViewer({
  images,
  index,
  alt,
  onClose,
}: {
  images: SiteImage[];
  index: number;
  alt: (n: number) => string;
  onClose: () => void;
}) {
  return (
    <Lightbox
      open
      index={index}
      close={onClose}
      slides={images.map((image, i) => ({
        src: image.src,
        width: image.width,
        height: image.height,
        alt: alt(i + 1),
      }))}
      controller={{ closeOnBackdropClick: true }}
    />
  );
}
