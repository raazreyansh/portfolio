"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { SectionHeader } from "@/components/section-header";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, GitBranch, ArrowRight } from "lucide-react";
import { staggerContainerFast, fadeUpVariant } from "@/lib/motion";
import { projects } from "@/content/projects";

const projectsToShow = projects;


export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 border-t border-border/40">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <SectionHeader
          label="Projects"
          title="Selected Engineering Projects"
          description="Every project is treated as a case study — with real problems, deliberate architecture decisions, and documented engineering trade-offs."
        />

        <motion.div
          variants={staggerContainerFast}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {projectsToShow.map((project) => (
            <motion.div key={project.title} variants={fadeUpVariant}>
              <div
                className={`group h-full flex flex-col p-6 rounded-2xl border transition-all duration-200 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-accent/5 ${
                  project.highlight
                    ? "border-accent/30 bg-gradient-to-br from-accent/5 to-surface"
                    : "border-border/60 bg-surface/50"
                } backdrop-blur-sm`}
              >
                {/* Category */}
                <div className="mb-4">
                  <Badge
                    variant="outline"
                    className="rounded-full text-xs font-semibold border-border/60 text-muted-foreground"
                  >
                    {project.category}
                  </Badge>
                </div>

                {/* Title with link to case study */}
                <h3 className="text-xl font-display font-bold text-text-primary mb-3 group-hover:text-accent transition-colors duration-150">
                  <Link href={`/projects/${project.slug}`} className="hover:underline underline-offset-4">
                    {project.title}
                  </Link>
                </h3>

                {/* Summary */}
                <p className="text-sm text-text-secondary leading-relaxed flex-1 mb-5">
                  {project.summary}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tech.map((t) => (
                    <span
                      key={t.name}
                      className="text-xs bg-background border border-border rounded-full px-2.5 py-0.5 font-mono text-muted-foreground"
                    >
                      {t.name}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 pt-3 border-t border-border/40">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-secondary hover:text-accent transition-colors duration-150"
                    >
                      <GitBranch className="w-3.5 h-3.5" />
                      GitHub
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} live demo`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-secondary hover:text-accent transition-colors duration-150"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Live Demo
                    </a>
                  )}
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`Read ${project.title} case study`}
                    className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline underline-offset-4"
                  >
                    Case Study <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
