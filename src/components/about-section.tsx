"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/section-header";
import { staggerContainer, fadeUpVariant } from "@/lib/motion";

export function AboutSection() {
  return (
    <section id="about-detail" className="py-24 border-t border-border/40">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <SectionHeader label="About" title="Engineering Journey" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-6 text-text-secondary leading-relaxed"
          >
            <motion.p variants={fadeUpVariant} className="text-base md:text-lg">
              My engineering journey began with <strong className="text-text-primary font-semibold">Mechanical Automobile Engineering</strong> before
              transitioning into Computer Science. Working at Apollo Tyres
              strengthened my analytical thinking, process discipline, and
              problem-solving approach.
            </motion.p>
            <motion.p variants={fadeUpVariant} className="text-base md:text-lg">
              Today I focus on designing and building <strong className="text-text-primary font-semibold">scalable web applications,
              backend systems, and AI-powered products</strong> using modern technologies.
            </motion.p>
            <motion.p variants={fadeUpVariant} className="text-base md:text-lg">
              I enjoy transforming ideas into reliable software with clean
              architecture, maintainable code, and practical user experiences.
            </motion.p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-6"
          >
            <motion.h3
              variants={fadeUpVariant}
              className="text-xl font-display font-bold text-text-primary"
            >
              How I Build Software
            </motion.h3>
            <div className="space-y-4">
              {[
                {
                  step: "01",
                  title: "Understand the problem",
                  desc: "Before writing a single line of code, I invest time understanding requirements, constraints, and the real problem to solve.",
                },
                {
                  step: "02",
                  title: "Design the architecture",
                  desc: "I choose technologies deliberately and design systems that remain maintainable as they grow.",
                },
                {
                  step: "03",
                  title: "Build and iterate",
                  desc: "I implement with clean, type-safe code, iterating on both the solution and the developer experience.",
                },
                {
                  step: "04",
                  title: "Document and ship",
                  desc: "Good software is intentional software. I document decisions and deploy with production-level quality in mind.",
                },
              ].map(({ step, title, desc }) => (
                <motion.div
                  key={step}
                  variants={fadeUpVariant}
                  className="flex gap-4 p-4 rounded-xl border border-border/40 bg-surface/40 hover:border-accent/30 transition-colors duration-150"
                >
                  <span className="text-xs font-mono font-bold text-accent mt-0.5 shrink-0">
                    {step}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-text-primary">{title}</p>
                    <p className="text-sm text-text-secondary mt-0.5">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
