import * as React from "react";
import Link from "next/link";
import { GitBranch, Link2, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface py-12 mt-24">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <Link href="/" className="text-xl font-bold font-display tracking-tight">
            SATYAM.
          </Link>
          <p className="text-sm text-text-secondary text-center md:text-left">
            Designed & Built by Satyam Kumar.
          </p>
        </div>
        
        <div className="flex items-center gap-5 text-text-secondary">
          <a href="https://github.com/raazreyansh" target="_blank" rel="noreferrer" className="hover:text-text-primary transition-colors">
            <span className="sr-only">GitHub</span>
            <GitBranch className="w-5 h-5" />
          </a>
          <a href="https://www.linkedin.com/in/satyaaaa" target="_blank" rel="noreferrer" className="hover:text-text-primary transition-colors">
            <span className="sr-only">LinkedIn</span>
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
          </a>
          <a href="mailto:akbaidya87@gmail.com" className="hover:text-text-primary transition-colors">
            <span className="sr-only">Email</span>
            <Mail className="w-5 h-5" />
          </a>
        </div>
        
        <div className="text-xs text-muted font-mono text-center md:text-right">
          <p>Built with Next.js, Tailwind CSS, React & Framer Motion</p>
          <p>Deployed on Vercel</p>
        </div>
      </div>
    </footer>
  );
}
