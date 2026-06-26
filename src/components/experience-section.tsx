"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/section-header";
import { staggerContainer, fadeUpVariant } from "@/lib/motion";

const timelineItems = [
  {
    type: "experience",
    company: "Apollo Tyres",
    role: "Graduate Engineer Trainee",
    period: "July 2025 — January 2026",
    location: "India",
    description:
      "Worked in a high-volume manufacturing environment focused on quality inspection and defect analysis. Collaborated with engineering teams to improve processes and identify root causes of manufacturing issues. This experience strengthened analytical thinking, attention to detail, documentation skills, and understanding of structured engineering workflows.",
    tags: ["Quality Engineering", "Process Analysis", "Root Cause Analysis", "Documentation"],
  },
];

const educationItems = [
  {
    degree: "Bachelor of Technology — Computer Science & Engineering",
    institution: "KK College of Engineering & Management",
    period: "2022 — 2026",
    note: "Expected Graduation 2026",
  },
  {
    degree: "Diploma — Mechanical Automobile Engineering",
    institution: "Chandil Polytechnic",
    period: "2019 — 2022",
    note: null,
  },
  {
    degree: "CBSE — Secondary Education",
    institution: "St. Michael Anglo Indian School",
    period: "— 2019",
    note: null,
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 border-t border-border/40">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <SectionHeader
          label="Experience"
          title="Professional Experience"
          description="Industrial experience that strengthened engineering discipline and analytical thinking."
        />

        {/* Experience Timeline */}
        <div className="relative space-y-8 mb-20">
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-border" aria-hidden="true" />
          {timelineItems.map((item, i) => (
            <motion.div
              key={i}
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="relative pl-12 md:pl-24"
            >
              {/* Node */}
              <div className="absolute left-2.5 md:left-6 top-1.5 h-3 w-3 rounded-full bg-accent ring-4 ring-background" aria-hidden="true" />

              <motion.div variants={fadeUpVariant} className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <div>
                    <h3 className="text-xl font-display font-bold text-text-primary">{item.role}</h3>
                    <p className="text-text-secondary font-semibold">{item.company}</p>
                  </div>
                  <span className="text-sm text-muted-foreground font-mono">{item.period}</span>
                </div>
                <p className="text-text-secondary leading-relaxed">{item.description}</p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-accent/10 text-accent border border-accent/20 rounded-full px-3 py-0.5 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Education */}
        <SectionHeader
          label="Education"
          title="Education"
        />
        <div className="relative space-y-8">
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-border" aria-hidden="true" />
          {educationItems.map((item, i) => (
            <motion.div
              key={i}
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              className="relative pl-12 md:pl-24"
            >
              <div className="absolute left-2.5 md:left-6 top-1.5 h-3 w-3 rounded-full bg-surface border-2 border-border" aria-hidden="true" />
              <motion.div variants={fadeUpVariant} className="space-y-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <div>
                    <h3 className="text-base font-semibold text-text-primary">{item.degree}</h3>
                    <p className="text-sm text-text-secondary">{item.institution}</p>
                    {item.note && (
                      <p className="text-xs text-accent font-medium mt-0.5">{item.note}</p>
                    )}
                  </div>
                  <span className="text-sm text-muted-foreground font-mono">{item.period}</span>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
