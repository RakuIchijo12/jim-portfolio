import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects } from "@/app/lib/data";
import ProjectView, { type Sibling } from "./project-gallery";
import SiteFooter from "@/app/components/site-footer";

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) return {};
  return {
    title: `${project.name} Case Study | Jimuel Dave Rodado`,
    description: project.overview,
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
