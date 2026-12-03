import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getCaseStudyBySlug,
  getCaseStudyProjects,
} from "@/lib/data/projects";
import CaseStudyLayout from "@/components/work/CaseStudyLayout";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getCaseStudyProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getCaseStudyBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.description,
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getCaseStudyBySlug(slug);

  if (!project) notFound();

  const caseStudies = getCaseStudyProjects();
  const currentIndex = caseStudies.findIndex((p) => p.slug === slug);
  const nextProject = caseStudies[(currentIndex + 1) % caseStudies.length];
  const prevProject =
    caseStudies[(currentIndex - 1 + caseStudies.length) % caseStudies.length];

  return (
    <Suspense fallback={<div className="min-h-screen bg-canvas" />}>
      <CaseStudyLayout
        project={project}
        nextProject={nextProject}
        prevProject={prevProject}
      />
    </Suspense>
  );
}
