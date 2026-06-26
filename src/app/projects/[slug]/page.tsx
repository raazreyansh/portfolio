import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, getProjectBySlug } from "@/content/projects";
import { ProjectCaseStudy } from "@/components/projects/project-case-study";
import { ProjectSchema } from "@/components/seo/json-ld";

interface Props {
  params: Promise<{ slug: string }>;
}

// Generate all static paths at build time
export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

// Generate per-page SEO metadata
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} — Satyam Kumar`,
    description: project.summary,
    openGraph: {
      title: `${project.title} | ${project.category}`,
      description: project.summary,
      type: "article",
    },
    alternates: {
      canonical: `https://satyamkumar.dev/projects/${slug}`,
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === slug);
  const prev = idx > 0 ? projects[idx - 1] : null;
  const next = idx < projects.length - 1 ? projects[idx + 1] : null;

  return (
    <>
      <ProjectSchema
        title={project.title}
        description={project.summary}
        url={`https://satyamkumar.dev/projects/${slug}`}
        dateCreated={project.year}
      />
      <ProjectCaseStudy project={project} prev={prev} next={next} />
    </>
  );
}
