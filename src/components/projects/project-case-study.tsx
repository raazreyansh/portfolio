"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Project } from "@/content/projects";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ArrowRight, ExternalLink, GitBranch } from "lucide-react";
import { staggerContainer, fadeUpVariant, staggerContainerFast } from "@/lib/motion";

interface ProjectCaseStudyProps {
  project: Project;
  prev: Project | null;
  next: Project | null;
}

const statusColors: Record<string, string> = {
  Production: "bg-success/10 text-success border-success/30",
  "In Progress": "bg-warning/10 text-warning border-warning/30",
  Archived: "bg-muted/10 text-muted-foreground border-border",
};

const categoryColors: Record<string, string> = {
  Frontend: "bg-success/10 text-success border-success/20",
  Language: "bg-accent/10 text-accent border-accent/20",
  Styling: "bg-purple-500/10 text-purple-500 border-purple-500/20",
  Backend: "bg-warning/10 text-warning border-warning/20",
  Database: "bg-error/10 text-error border-error/20",
  AI: "bg-purple-500/10 text-purple-500 border-purple-500/20",
  Auth: "bg-accent/10 text-accent border-accent/20",
  Deployment: "bg-success/10 text-success border-success/20",
  Tools: "bg-muted/10 text-muted-foreground border-border",
  Visualisation: "bg-warning/10 text-warning border-warning/20",
};

export function ProjectCaseStudy({ project, prev, next }: ProjectCaseStudyProps) {
  // Group tech by category
  const techByCategory = project.tech.reduce<Record<string, string[]>>(
    (acc, t) => {
      if (!acc[t.category]) acc[t.category] = [];
      acc[t.category].push(t.name);
      return acc;
    },
    {}
  );

  return (
    <article className="min-h-screen">
      {/* Hero */}
      <section className="relative border-b border-border/40 py-16 md:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-accent/8 via-background to-background"
        />
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {/* Back link */}
            <motion.div variants={fadeUpVariant}>
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-accent transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Projects
              </Link>
            </motion.div>

            {/* Badges */}
            <motion.div variants={fadeUpVariant} className="flex flex-wrap gap-2">
              <Badge variant="outline" className="rounded-full text-xs font-semibold border-border/60 text-muted-foreground">
                {project.category}
              </Badge>
              <Badge
                variant="outline"
                className={`rounded-full text-xs font-semibold border ${statusColors[project.status]}`}
              >
                {project.status}
              </Badge>
              <Badge variant="outline" className="rounded-full text-xs font-mono border-border/60 text-muted-foreground">
                {project.year}
              </Badge>
            </motion.div>

            {/* Title */}
            <motion.h1
              variants={fadeUpVariant}
              className="text-4xl md:text-6xl font-display font-bold tracking-tight text-text-primary"
            >
              {project.title}
            </motion.h1>

            {/* Summary */}
            <motion.p variants={fadeUpVariant} className="text-lg md:text-xl text-text-secondary leading-relaxed max-w-3xl">
              {project.summary}
            </motion.p>

            {/* Actions */}
            <motion.div variants={fadeUpVariant} className="flex flex-wrap gap-3 pt-2">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} GitHub repository`}
                  className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-surface/60 px-4 py-2 text-sm font-semibold hover:border-accent/50 hover:bg-accent/5 hover:-translate-y-0.5 transition-all duration-150"
                >
                  <GitBranch className="w-4 h-4" /> View on GitHub
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} live demo`}
                  className="inline-flex items-center gap-2 rounded-full bg-accent text-white px-4 py-2 text-sm font-semibold hover:bg-accent/90 hover:-translate-y-0.5 transition-all duration-150"
                >
                  <ExternalLink className="w-4 h-4" /> Live Demo
                </a>
              )}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Case Study Body */}
      <div className="container mx-auto px-4 md:px-8 max-w-5xl py-16 space-y-20">

        {/* Problem + Solution */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-10"
        >
          <motion.div variants={fadeUpVariant} className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-error">Problem</h2>
            <p className="text-text-secondary leading-relaxed">{project.problem}</p>
          </motion.div>
          <motion.div variants={fadeUpVariant} className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-success">Solution</h2>
            <p className="text-text-secondary leading-relaxed">{project.solution}</p>
          </motion.div>
        </motion.div>

        {/* Architecture */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="space-y-6"
        >
          <motion.h2 variants={fadeUpVariant} className="text-2xl font-display font-bold text-text-primary">
            System Architecture
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {project.architecture.map((layer, i) => (
              <motion.div
                key={i}
                variants={fadeUpVariant}
                className="rounded-xl border border-border/50 bg-surface/50 p-5 space-y-3"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-accent font-bold">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="text-sm font-semibold text-text-primary">{layer.layer}</h3>
                </div>
                <ul className="space-y-1.5 list-none">
                  {layer.items.map((item) => (
                    <li key={item} className="text-xs text-text-secondary flex items-start gap-2">
                      <span className="text-accent mt-0.5 shrink-0">→</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tech Stack */}
        <motion.div
          variants={staggerContainerFast}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="space-y-6"
        >
          <motion.h2 variants={fadeUpVariant} className="text-2xl font-display font-bold text-text-primary">
            Technology Stack
          </motion.h2>
          <div className="space-y-4">
            {Object.entries(techByCategory).map(([cat, items]) => (
              <motion.div key={cat} variants={fadeUpVariant} className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground w-20 shrink-0">{cat}</span>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-semibold ${categoryColors[cat] ?? "bg-surface text-text-secondary border-border"}`}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Key Features */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="space-y-6"
        >
          <motion.h2 variants={fadeUpVariant} className="text-2xl font-display font-bold text-text-primary">
            Key Features
          </motion.h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 list-none">
            {project.features.map((feature, i) => (
              <motion.li
                key={i}
                variants={fadeUpVariant}
                className="flex items-start gap-3 rounded-lg border border-border/40 bg-surface/40 px-4 py-3"
              >
                <span className="text-accent font-mono text-xs font-bold mt-0.5 shrink-0">✓</span>
                <span className="text-sm text-text-secondary">{feature}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Engineering Challenges */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="space-y-6"
        >
          <motion.h2 variants={fadeUpVariant} className="text-2xl font-display font-bold text-text-primary">
            Engineering Challenges
          </motion.h2>
          <div className="space-y-5">
            {project.challenges.map((c, i) => (
              <motion.div
                key={i}
                variants={fadeUpVariant}
                className="rounded-xl border border-border/50 bg-surface/40 p-6 space-y-4"
              >
                <div className="space-y-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-error">Challenge</span>
                  <p className="text-sm text-text-primary font-medium leading-relaxed">{c.problem}</p>
                </div>
                <div className="space-y-2 border-t border-border/40 pt-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-success">Solution</span>
                  <p className="text-sm text-text-secondary leading-relaxed">{c.solution}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Lessons Learned */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="space-y-6"
        >
          <motion.h2 variants={fadeUpVariant} className="text-2xl font-display font-bold text-text-primary">
            Lessons Learned
          </motion.h2>
          <ul className="space-y-3 list-none">
            {project.lessons.map((lesson, i) => (
              <motion.li key={i} variants={fadeUpVariant} className="flex items-start gap-3">
                <span className="text-accent font-mono text-xs font-bold mt-0.5 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-sm text-text-secondary leading-relaxed">{lesson}</p>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Future Roadmap */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="space-y-6"
        >
          <motion.h2 variants={fadeUpVariant} className="text-2xl font-display font-bold text-text-primary">
            Future Roadmap
          </motion.h2>
          <div className="flex flex-wrap gap-2">
            {project.future.map((item, i) => (
              <motion.span
                key={i}
                variants={fadeUpVariant}
                className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-surface/60 px-3 py-1.5 text-xs font-medium text-text-secondary"
              >
                <span aria-hidden="true" className="text-muted-foreground">◇</span>
                {item}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Prev / Next Navigation */}
        <motion.nav
          variants={staggerContainerFast}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          aria-label="Project navigation"
          className="border-t border-border/40 pt-12 grid grid-cols-2 gap-4"
        >
          {prev ? (
            <motion.div variants={fadeUpVariant}>
              <Link
                href={`/projects/${prev.slug}`}
                className="group flex flex-col gap-1 p-4 rounded-xl border border-border/50 hover:border-accent/40 hover:bg-surface/60 transition-all duration-150"
              >
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground font-semibold">
                  <ArrowLeft className="w-3 h-3" /> Previous
                </span>
                <span className="font-display font-bold text-sm text-text-primary group-hover:text-accent transition-colors">
                  {prev.title}
                </span>
              </Link>
            </motion.div>
          ) : (
            <div />
          )}

          {next ? (
            <motion.div variants={fadeUpVariant}>
              <Link
                href={`/projects/${next.slug}`}
                className="group flex flex-col items-end gap-1 p-4 rounded-xl border border-border/50 hover:border-accent/40 hover:bg-surface/60 transition-all duration-150"
              >
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground font-semibold">
                  Next <ArrowRight className="w-3 h-3" />
                </span>
                <span className="font-display font-bold text-sm text-text-primary group-hover:text-accent transition-colors">
                  {next.title}
                </span>
              </Link>
            </motion.div>
          ) : (
            <div />
          )}
        </motion.nav>
      </div>
    </article>
  );
}
