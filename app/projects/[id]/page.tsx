import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects } from "@/app/lib/data";
import { lookFor, pad } from "@/app/lib/project-looks";
import ProjectView, { type Sibling } from "./project-gallery";
import SiteFooter from "@/app/components/site-footer";

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
  const { id } = await params;
  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) return {};
  const project = projects[index];
  const title = `${project.name} Case Study | Jimuel Dave Rodado`;
  const share = `Mission ${pad(index + 1)}: ${project.tagline}.`;
  // The mission's own card, made by scripts/og-images.mjs.
  const image = {
    url: `/og/${project.id}.jpg`,
    width: 1200,
    height: 630,
    alt: `${project.name}, "${lookFor(project.id).codename}": a ${project.category.toLowerCase()} case study by Jimuel Dave Rodado`,
  };
  return {
    title,
    description: project.overview,
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: {
      title,
      description: share,
      url: `/projects/${project.id}`,
      type: "article",
      locale: "en_PH",
      siteName: "Jimuel Dave Rodado",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: share,
      images: [image],
    },
  };
}

export default async function ProjectCaseStudyPage(
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) notFound();

  const project = projects[index];

  /** Wrap around so the missions read as a continuous set. */
  const sibling = (i: number): Sibling => {
    const k = (i + projects.length) % projects.length;
    const p = projects[k];
    return { id: p.id, name: p.name, category: p.category, n: k + 1 };
  };

  return (
    <>
      <ProjectView
        project={project}
        index={index + 1}
        total={projects.length}
        prev={projects.length > 1 ? sibling(index - 1) : null}
        next={projects.length > 1 ? sibling(index + 1) : null}
      />
      <SiteFooter />
    </>
  );
}
