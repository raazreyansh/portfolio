import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you are looking for does not exist.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
      <p className="font-mono text-sm font-bold text-accent mb-4">404</p>
      <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-text-primary mb-4">
        Page Not Found
      </h1>
      <p className="text-text-secondary max-w-md mb-10">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-full bg-accent text-white px-6 py-2.5 text-sm font-semibold hover:-translate-y-0.5 hover:bg-accent/90 transition-all duration-150"
      >
        ← Back to Home
      </Link>
    </main>
  );
}
