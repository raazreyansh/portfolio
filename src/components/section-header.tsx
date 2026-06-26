"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { staggerContainer, fadeUpVariant } from "@/lib/motion";

interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
}

export function SectionHeader({ label, title, description }: SectionHeaderProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className="mb-16 space-y-4"
    >
      <motion.div variants={fadeUpVariant}>
        <Badge
          variant="outline"
          className="rounded-full text-xs font-semibold uppercase tracking-widest text-accent border-accent/30 bg-accent/5"
        >
          {label}
        </Badge>
      </motion.div>
      <motion.h2
        variants={fadeUpVariant}
        className="text-3xl md:text-4xl font-display font-bold tracking-tight text-text-primary"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          variants={fadeUpVariant}
          className="text-base text-text-secondary leading-relaxed max-w-2xl"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}
