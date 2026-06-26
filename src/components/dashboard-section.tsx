"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Briefcase,
  GraduationCap,
  LayoutGrid,
  Terminal,
  GitCommitHorizontal,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { staggerContainerFast, fadeUpVariant } from "@/lib/motion";

const dashboardStats = [
  {
    title: "Full-Stack Projects",
    value: "6+",
    description: "Production-ready web apps",
    icon: <LayoutGrid className="w-5 h-5 text-accent" />,
  },
  {
    title: "Industrial Experience",
    value: "6 mos",
    description: "Apollo Tyres GET",
    icon: <Briefcase className="w-5 h-5 text-warning" />,
  },
  {
    title: "Technologies",
    value: "15+",
    description: "Frameworks & Databases",
    icon: <Terminal className="w-5 h-5 text-success" />,
  },
  {
    title: "GitHub Activity",
    value: "Active",
    description: "Continuous contributions",
    icon: <GitCommitHorizontal className="w-5 h-5 text-primary" />,
  },
  {
    title: "Core CS",
    value: "Strong",
    description: "DSA, DBMS, OS, Networks",
    icon: <GraduationCap className="w-5 h-5 text-destructive" />,
  },
  {
    title: "Current Focus",
    value: "AI",
    description: "LLMs & Smart Workflows",
    icon: <Code2 className="w-5 h-5 text-accent" />,
  },
];

export function DashboardSection() {
  return (
    <section className="container mx-auto px-4 md:px-8 max-w-7xl py-12 -mt-4 relative z-10">
      <motion.div
        variants={staggerContainerFast}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3"
      >
        {dashboardStats.map((stat, i) => (
          <motion.div key={i} variants={fadeUpVariant}>
            <Card className="h-full bg-surface/60 backdrop-blur-sm border-border/60 hover:border-accent/40 hover:-translate-y-1.5 transition-all duration-200 hover:shadow-lg hover:shadow-accent/5">
              <CardHeader className="p-4 pb-2 flex flex-row items-center justify-between space-y-0">
                <CardTitle className="text-xs font-semibold text-text-secondary uppercase tracking-wide">
                  {stat.title}
                </CardTitle>
                <div aria-hidden="true">{stat.icon}</div>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <div className="text-2xl font-display font-bold text-text-primary">
                  {stat.value}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
