import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectView } from "@/components/ProjectView";
import { getProject, projects, type Project } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

function shareImage(project: Project) {
  if (project.poster) return { url: project.poster.src, width: project.poster.width, height: project.poster.height };
  if (project.gallery?.[0]) {
    const [first] = project.gallery;
    return { url: first.src, width: first.width, height: first.height };
  }
  if (project.youtubeId) {
    return { url: `https://i.ytimg.com/vi/${project.youtubeId}/maxresdefault.jpg`, width: 1280, height: 720 };
  }
  return undefined;
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const image = shareImage(project);
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.title,
      description: project.description,
      images: image ? [{ ...image, alt: project.title }] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return <ProjectView project={project} />;
}
