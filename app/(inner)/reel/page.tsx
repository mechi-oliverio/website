import type { Metadata } from "next";
import { ProjectView } from "@/components/ProjectView";
import { reel } from "@/content/projects";

export const metadata: Metadata = {
  title: "Reel",
  description: reel.description,
  alternates: { canonical: "/reel" },
  openGraph: {
    images: [{ url: `https://i.ytimg.com/vi/${reel.youtubeId}/maxresdefault.jpg`, width: 1280, height: 720 }],
  },
};

export default function ReelPage() {
  return <ProjectView project={reel} />;
}
