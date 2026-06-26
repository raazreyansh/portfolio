"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/section-header";
import { staggerContainer, fadeUpVariant } from "@/lib/motion";

const skills: Record<string, string[]> = {
  Programming: ["Java", "TypeScript", "JavaScript", "Python", "SQL"],
  Frontend: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS", "Framer Motion"],
  Backend: ["Node.js", "Express", "FastAPI", "REST APIs", "JWT"],
  Databases: ["PostgreSQL", "MySQL", "Supabase", "Prisma ORM"],
  "Developer Tools": ["Git", "GitHub", "Docker", "Linux", "VS Code", "Postman"],
  AI: ["Generative AI", "Prompt Engineering", "OpenAI APIs", "Claude APIs", "LLMs"],
  "Core CS": [
    "Data Structures",
    "Algorithms",
    "DBMS",
    "Operating Systems",
    "Computer Networks",
    "OOP",
    "SDLC",
  ],
};

const categoryColors: Record<string, string> = {
  Programming: "bg-accent/10 text-accent border-accent/20 hover:border-accent/50",
  Frontend: "bg-success/10 text-success border-success/20 hover:border-success/50",
  Backend: "bg-warning/10 text-warning border-warning/20 hover:border-warning/50",
  Databases: "bg-error/10 text-error border-error/20 hover:border-error/50",
  "Developer Tools": "bg-text-secondary/10 text-text-secondary border-text-secondary/20 hover:border-text-secondary/50",
  AI: "bg-purple-500/10 text-purple-500 border-purple-500/20 hover:border-purple-500/50",
  "Core CS": "bg-accent/10 text-accent border-accent/20 hover:border-accent/50",
};

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 border-t border-border/40">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <SectionHeader
          label="Skills"
          title="Technology Stack"
          description="Technologies I use to design, build, and ship production software."
        />

        <div className="space-y-10">
          {Object.entries(skills).map(([category, techs]) => (
            <motion.div
              key={category}
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="space-y-3"
            >
              <motion.h3
                variants={fadeUpVariant}
                className="text-xs font-bold uppercase tracking-widest text-muted-foreground"
              >
                {category}
              </motion.h3>
              <div className="flex flex-wrap gap-2">
                {techs.map((tech) => (
                  <motion.span
                    key={tech}
                    variants={fadeUpVariant}
                    className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold cursor-default
                      transition-all duration-150 hover:-translate-y-0.5 hover:shadow-sm
                      ${categoryColors[category] ?? "bg-surface text-text-secondary border-border hover:border-accent/30"}`}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
