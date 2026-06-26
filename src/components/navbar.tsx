"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { ThemeToggle } from "./theme-toggle";
import { Button, buttonVariants } from "@/components/ui/button";
import { Download, MenuIcon, X } from "lucide-react";

const NAV_ITEMS = [
  { name: "About", href: "#about-detail" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  useMotionValueEvent(scrollY, "change", (latest: number) => {
    const previous = scrollY.getPrevious() ?? 0;
    setIsScrolled(latest > 50);
    if (latest > previous && latest > 150) {
      setHidden(true);
      setMobileOpen(false);
    } else {
      setHidden(false);
    }
  });

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-lg border-b border-border shadow-sm"
          : "bg-transparent border-transparent"
      }`}
      role="banner"
    >
      <div className="container mx-auto px-4 md:px-8 max-w-7xl h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          aria-label="Satyam Kumar home"
          className="text-lg font-display font-bold tracking-tight hover:opacity-80 transition-opacity"
        >
          SATYAM.
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center gap-7 text-sm font-medium text-text-secondary list-none">
            {NAV_ITEMS.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="relative group hover:text-text-primary transition-colors duration-150"
                >
                  {item.name}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-0.5 left-0 h-px w-0 bg-accent transition-all duration-200 group-hover:w-full"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="https://drive.google.com/file/d/12G62gcdOtXDHx1w4h5N_U0eDVPLXUjtb/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({
              variant: "outline",
              size: "sm",
              className: "hidden md:inline-flex rounded-full gap-1.5 font-semibold"
            })}
            aria-label="Download Resume"
          >
            <Download className="w-3.5 h-3.5" />
            Resume
          </a>
          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden rounded-full w-10 h-10"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.nav
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18 }}
          aria-label="Mobile navigation"
          className="md:hidden bg-background/95 backdrop-blur-lg border-b border-border px-4 pb-5 pt-2"
        >
          <ul className="flex flex-col gap-4 list-none">
            {NAV_ITEMS.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-base font-semibold text-text-secondary hover:text-text-primary transition-colors py-1"
                >
                  {item.name}
                </Link>
              </li>
            ))}
            <li>
              <a
                href="https://drive.google.com/file/d/12G62gcdOtXDHx1w4h5N_U0eDVPLXUjtb/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({
                  className: "w-full rounded-full gap-2 mt-2"
                })}
                aria-label="Download Resume"
              >
                <Download className="w-4 h-4" /> Download Resume
              </a>
            </li>
          </ul>
        </motion.nav>
      )}
    </motion.header>
  );
}
