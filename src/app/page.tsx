import { Suspense } from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/hero-section";
import { DashboardSection } from "@/components/dashboard-section";
import { AboutSection } from "@/components/about-section";
import { ProjectsSection } from "@/components/projects-section";
import { ExperienceSection } from "@/components/experience-section";
import { SkillsSection } from "@/components/skills-section";
import { GitHubSection } from "@/components/github/github-section";
import { ContactSection } from "@/components/contact-section";
import {
  ContributionSkeleton,
  RepoCardSkeleton,
} from "@/components/github/skeletons";

export const metadata: Metadata = {
  title: "Satyam Kumar | Software Engineer",
  description:
    "Final-year Computer Science Engineering student building scalable web applications, backend systems, and AI-powered software. Open to Software Engineering opportunities.",
  openGraph: {
    title: "Satyam Kumar | Software Engineer",
    description:
      "Building scalable web applications, backend systems, and AI-powered software with modern engineering practices.",
    type: "website",
  },
};

function GitHubSkeleton() {
  return (
    <section className="py-24 border-t border-border/40">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl space-y-10">
        <div className="h-8 w-48 rounded bg-border/40 animate-pulse" />
        <ContributionSkeleton />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <RepoCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main" className="flex-1 flex flex-col pt-16">
        <HeroSection />
        <DashboardSection />
        <AboutSection />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <Suspense fallback={<GitHubSkeleton />}>
          <GitHubSection />
        </Suspense>
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
