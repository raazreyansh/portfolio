"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Download } from "lucide-react";
import { staggerContainer, fadeUpVariant } from "@/lib/motion";

export function HeroSection() {
  return (
    <section
      id="about"
      className="relative container mx-auto px-4 md:px-8 max-w-7xl min-h-[88vh] flex flex-col justify-center py-20"
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full bg-accent/10 blur-[120px]" />
        <div className="absolute -top-20 right-0 h-[400px] w-[400px] rounded-full bg-accent/5 blur-[100px]" />
      </div>

      <div className="flex flex-col-reverse lg:flex-row items-center lg:items-start justify-between gap-12 lg:gap-8 w-full mt-10 lg:mt-0">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-3xl space-y-8 flex-1"
        >
          {/* Availability badge */}
          <motion.div variants={fadeUpVariant}>
            <Badge
              variant="outline"
              className="px-3 py-1 rounded-full border-border/60 bg-surface/60 backdrop-blur-sm text-sm font-medium text-text-secondary"
            >
              <span className="relative mr-2 flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              Open to Software Engineering Opportunities
            </Badge>
          </motion.div>

          {/* Name + Roles */}
          <motion.div variants={fadeUpVariant} className="space-y-3">
            <h1 className="text-[clamp(3rem,8vw,5.5rem)] font-display font-bold tracking-tight leading-[1.05] text-text-primary">
              SATYAM<br />KUMAR
            </h1>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-base md:text-lg font-medium text-text-secondary">
              <span>Software Engineer</span>
              <span className="text-border">•</span>
              <span>Full Stack Developer</span>
              <span className="text-border">•</span>
              <span>AI Developer</span>
            </div>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={fadeUpVariant}
            className="text-base md:text-lg text-text-secondary leading-relaxed max-w-2xl"
          >
            Final-year Computer Science Engineering student with industrial experience
            and hands-on expertise in building full-stack applications, scalable
            backend systems, and AI-powered software using modern development practices.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeUpVariant} className="flex flex-wrap items-center gap-4">
            <Link
              href="/#projects"
              className={buttonVariants({
                size: "lg",
                className: "rounded-full gap-2 font-semibold shadow-md hover:-translate-y-0.5 transition-transform duration-150"
              })}
              aria-label="View Projects"
            >
              View Projects <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://drive.google.com/file/d/12G62gcdOtXDHx1w4h5N_U0eDVPLXUjtb/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "rounded-full gap-2 hover:-translate-y-0.5 transition-transform duration-150"
              })}
              aria-label="Download Resume"
            >
              Download Resume <Download className="w-4 h-4" />
            </a>
          </motion.div>

          {/* Quick info */}
          <motion.ul
            variants={fadeUpVariant}
            className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-text-secondary pt-4 list-none"
          >
            {[
              { icon: "📍", text: "India" },
              { icon: "🎓", text: "B.Tech Computer Science Engineering" },
              { icon: "🏭", text: "Graduate Engineer Trainee — Apollo Tyres" },
              { icon: "💼", text: "Open to Full-Time Opportunities" },
            ].map(({ icon, text }) => (
              <li key={text} className="flex items-center gap-2">
                <span aria-hidden="true">{icon}</span>
                <span>{text}</span>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-56 h-56 md:w-72 md:h-72 lg:w-96 lg:h-96 shrink-0 rounded-[2rem] overflow-hidden border-4 border-surface shadow-2xl relative"
        >
          <Image 
            src="/profile.jpg" 
            alt="Satyam Kumar" 
            fill 
            className="object-cover hover:scale-105 transition-transform duration-500" 
            priority 
          />
        </motion.div>
      </div>
    </section>
  );
}
