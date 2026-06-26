"use client";

import { motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { Mail, FileText, ArrowUpRight } from "lucide-react";
import { staggerContainer, staggerContainerFast, fadeUpVariant } from "@/lib/motion";

function Github(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a5.4 5.4 0 0 0-1.5-3.8 5.3 5.3 0 0 0-.1-3.8s-1.2-.4-3.9 1.4a13.3 13.3 0 0 0-7 0C6.2 1.4 5 1.8 5 1.8a5.3 5.3 0 0 0-.1 3.8 5.4 5.4 0 0 0-1.5 3.8c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4" />
    </svg>
  );
}

function Linkedin(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="py-24 border-t border-border/40">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="max-w-2xl"
        >
          <motion.div variants={fadeUpVariant}>
            <span className="text-xs font-bold uppercase tracking-widest text-accent">Contact</span>
          </motion.div>

          <motion.h2
            variants={fadeUpVariant}
            className="mt-4 text-3xl md:text-5xl font-display font-bold tracking-tight text-text-primary leading-tight"
          >
            Let&apos;s build software<br />that matters.
          </motion.h2>

          <motion.p variants={fadeUpVariant} className="mt-6 text-base md:text-lg text-text-secondary leading-relaxed">
            I&apos;m currently seeking Software Engineering opportunities where I can contribute to building
            scalable products while continuing to grow as an engineer. Whether you&apos;re hiring for a
            graduate role or full-time position, I&apos;d be glad to connect.
          </motion.p>

          <motion.div variants={fadeUpVariant} className="mt-10 flex flex-wrap gap-3">
            <a
              href="mailto:akbaidya87@gmail.com"
              className={buttonVariants({ size: "lg", className: "w-full sm:w-auto gap-2 rounded-full font-semibold" })}
            >
              <Mail className="w-4 h-4" /> Email Me
            </a>
            <a
              href="https://github.com/raazreyansh"
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline", size: "lg", className: "w-full sm:w-auto gap-2 rounded-full" })}
            >
              <Github className="w-4 h-4" /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/satyaaaa"
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline", size: "lg", className: "w-full sm:w-auto gap-2 rounded-full" })}
            >
              <Linkedin className="w-4 h-4" /> LinkedIn
            </a>
            <a
              href="https://drive.google.com/file/d/12G62gcdOtXDHx1w4h5N_U0eDVPLXUjtb/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download Resume"
              className={buttonVariants({ variant: "outline", size: "lg", className: "w-full sm:w-auto gap-2 rounded-full" })}
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Resume
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
