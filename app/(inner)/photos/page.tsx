import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import { PageHeader } from "@/components/PageHeader";
import { photoImages } from "@/content/images";

export const metadata: Metadata = {
  title: "Photos",
  description: "Fotografías de Mechi Oliverio, actriz.",
  alternates: { canonical: "/photos" },
  openGraph: {
    images: [
      {
        url: photoImages[0].src,
        width: photoImages[0].width,
        height: photoImages[0].height,
        alt: "Mechi Oliverio",
      },
    ],
  },
};

export default function PhotosPage() {
  return (
    <>
      <PageHeader title="Photos" />
      <Gallery images={photoImages} label="Mechi Oliverio, fotografía" />
    </>
  );
}
