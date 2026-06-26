// Central project data store — single source of truth for all project content

export interface TechItem {
  name: string;
  category: string;
}

export interface ArchNode {
  layer: string;
  items: string[];
}

export interface Challenge {
  problem: string;
  solution: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  status: "Production" | "In Progress" | "Archived";
  year: string;
  summary: string;
  problem: string;
  solution: string;
  architecture: ArchNode[];
  tech: TechItem[];
  features: string[];
  challenges: Challenge[];
  lessons: string[];
  future: string[];
  github: string | null;
  demo: string | null;
  highlight: boolean;
}

export const projects: Project[] = [
  {
    slug: "gurly",
    title: "GURLY",
    category: "Full Stack E-commerce Platform",
    status: "Production",
    year: "2024",
    summary:
      "A production-oriented fashion e-commerce platform built with a modern React ecosystem, featuring authentication, product management, inventory handling, and scalable backend architecture.",
    problem:
      "Small online fashion brands often struggle with expensive e-commerce platforms that lack flexibility and modern user experiences. Existing solutions are either overpriced, locked to specific ecosystems, or poorly architected for growth.",
    solution:
      "Built a clean, scalable e-commerce foundation using Next.js App Router with Supabase for authentication and real-time data, Prisma ORM for type-safe database access, and a fully normalized PostgreSQL schema. The result is a maintainable codebase that can support real product catalogues and customer orders.",
    architecture: [
      {
        layer: "Frontend",
        items: ["Next.js App Router", "React Server Components", "Tailwind CSS", "shadcn/ui"],
      },
      {
        layer: "Backend & Database",
        items: ["Supabase (Auth + Realtime)", "Prisma ORM", "PostgreSQL"],
      },
      {
        layer: "Deployment",
        items: ["Vercel (Frontend)", "Supabase Cloud (Database)"],
      },
    ],
    tech: [
      { name: "Next.js", category: "Frontend" },
      { name: "React", category: "Frontend" },
      { name: "TypeScript", category: "Language" },
      { name: "Tailwind CSS", category: "Styling" },
      { name: "Supabase", category: "Backend" },
      { name: "Prisma ORM", category: "Database" },
      { name: "PostgreSQL", category: "Database" },
      { name: "Vercel", category: "Deployment" },
    ],
    features: [
      "Supabase authentication with protected routes",
      "Prisma schema with normalized product, inventory, and order models",
      "Server-side rendered product catalogue",
      "Type-safe API layer with full TypeScript coverage",
      "Responsive design across all breakpoints",
      "Optimised images with Next.js Image component",
      "Modern App Router with React Server Components",
    ],
    challenges: [
      {
        problem: "Designing a normalized database schema that supports product variants, inventory levels, and order tracking simultaneously.",
        solution: "Modelled products with a separate variants table linked by product ID, with inventory tracked at the variant level. Used Prisma's relation API to keep queries clean and type-safe.",
      },
      {
        problem: "Balancing server-side rendering with client interactivity for cart and authentication state.",
        solution: "Used React Server Components for catalogue pages (static and fast) and client components only for interactive UI — auth state managed through Supabase's client SDK.",
      },
    ],
    lessons: [
      "Database normalization decisions made early save significant refactoring later.",
      "Prisma's type generation removes an entire class of runtime errors from database operations.",
      "Server Components dramatically reduce JavaScript bundle size for content-heavy pages.",
      "Supabase's Row Level Security is the right approach for protecting multi-user data at the database level.",
    ],
    future: [
      "Add Stripe payment integration",
      "Build admin dashboard for inventory management",
      "Implement order tracking and email notifications",
      "Add product search and filtering",
    ],
    github: "#",
    demo: "#",
    highlight: true,
  },
  {
    slug: "skillgraph-ai",
    title: "SkillGraph AI",
    category: "AI Career Intelligence Platform",
    status: "In Progress",
    year: "2024",
    summary:
      "An AI-powered platform that analyses developer profiles, resumes, and GitHub activity to generate career insights, skill gap analysis, and personalised engineering recommendations.",
    problem:
      "Developers struggle to objectively evaluate their own skill gaps, career positioning, and what technologies to learn next. Most career tools produce generic advice that does not account for individual technical profiles.",
    solution:
      "Built a system that ingests structured developer data (resume, GitHub, skills) through a FastAPI backend, processes it through an LLM pipeline, and surfaces structured insights via a Next.js frontend. Each insight is grounded in the developer's actual data rather than generic templates.",
    architecture: [
      {
        layer: "Frontend",
        items: ["Next.js App Router", "TypeScript", "Tailwind CSS"],
      },
      {
        layer: "AI Backend",
        items: ["FastAPI (Python)", "OpenAI API", "Prompt Engineering Pipeline"],
      },
      {
        layer: "Data Layer",
        items: ["PostgreSQL", "Supabase", "GitHub REST API"],
      },
    ],
    tech: [
      { name: "Next.js", category: "Frontend" },
      { name: "TypeScript", category: "Language" },
      { name: "FastAPI", category: "Backend" },
      { name: "Python", category: "Language" },
      { name: "OpenAI API", category: "AI" },
      { name: "PostgreSQL", category: "Database" },
      { name: "Supabase", category: "Backend" },
    ],
    features: [
      "Resume parsing and skill extraction",
      "GitHub profile integration and repository analysis",
      "LLM-generated career insight reports",
      "Skill gap identification against target roles",
      "Technology recommendation engine",
      "Structured JSON output from LLM (not free-form text)",
    ],
    challenges: [
      {
        problem: "Getting consistent, structured output from LLM API calls rather than unstructured paragraphs.",
        solution: "Designed prompt templates that explicitly request JSON output with a defined schema, then validate the response with Pydantic models in the FastAPI layer. Malformed outputs are retried once before falling back to a safe default.",
      },
      {
        problem: "Aggregating developer data from multiple sources (resume PDF, GitHub API, manual input) into a unified profile.",
        solution: "Built a data aggregation pipeline in FastAPI that normalises inputs from each source into a common developer profile model, handling missing fields gracefully.",
      },
    ],
    lessons: [
      "Structured prompting (JSON schemas in the prompt) is significantly more reliable than asking for free-form output and parsing it.",
      "Separation between the AI orchestration layer (Python/FastAPI) and the user interface (Next.js) makes the system much easier to test and iterate.",
      "Rate limiting and caching API calls to OpenAI is essential during development to control costs.",
    ],
    future: [
      "Multi-source profile ingestion (LinkedIn, Leetcode)",
      "Interview preparation modules",
      "Learning path recommendations with curated resources",
      "Company matching based on skill profile",
    ],
    github: "#",
    demo: null,
    highlight: true,
  },
  {
    slug: "nova-super-ai",
    title: "NOVA Super AI",
    category: "Desktop AI Assistant",
    status: "In Progress",
    year: "2024",
    summary:
      "An intelligent desktop assistant that automates workflows, executes system commands, and assists users through voice interaction and LLM-powered conversations.",
    problem:
      "Most AI assistants are web-only and disconnected from the local machine. Developers and power users need an assistant that understands context, can execute local commands, and automates repetitive desktop tasks.",
    solution:
      "Built a Python desktop application with a modular architecture — voice input captures user intent, an LLM interprets it within context, and an action executor performs local operations (file management, app launching, script execution). Each module is independently replaceable.",
    architecture: [
      {
        layer: "Input Layer",
        items: ["Voice Processing (speech-to-text)", "Text Input"],
      },
      {
        layer: "Intelligence Layer",
        items: ["LLM (Claude / OpenAI)", "Context Manager", "Prompt Orchestration"],
      },
      {
        layer: "Execution Layer",
        items: ["Local System Commands", "File Operations", "Application Control"],
      },
    ],
    tech: [
      { name: "Python", category: "Language" },
      { name: "Claude APIs", category: "AI" },
      { name: "OpenAI APIs", category: "AI" },
      { name: "Speech Recognition", category: "AI" },
      { name: "Automation Libraries", category: "Tools" },
    ],
    features: [
      "Wake-word voice activation",
      "Natural language system command execution",
      "Persistent conversation context",
      "Multi-LLM support (Claude + OpenAI)",
      "Plugin architecture for custom automations",
      "Offline-capable fallback mode",
    ],
    challenges: [
      {
        problem: "Managing conversation context across long sessions without exceeding token limits.",
        solution: "Implemented a sliding context window that summarises older conversation history into a compact representation, preserving important context while staying within model limits.",
      },
      {
        problem: "Ensuring safe execution of local system commands — LLMs can hallucinate dangerous instructions.",
        solution: "Built a command whitelist and validation layer that checks every generated command against an allowed pattern list before execution. Destructive operations require explicit confirmation.",
      },
    ],
    lessons: [
      "Context management is the hardest problem in production AI applications — not the model itself.",
      "Safety validation around AI-generated actions is non-negotiable before execution.",
      "Modular architecture (separate input / intelligence / execution layers) makes iteration and testing significantly easier.",
    ],
    future: [
      "Browser automation integration",
      "Calendar and email management",
      "Cross-platform packaging (Windows + macOS)",
      "Local LLM support (Ollama)",
    ],
    github: "#",
    demo: null,
    highlight: false,
  },
  {
    slug: "smarttable-os",
    title: "SmartTable OS",
    category: "Restaurant Management Platform",
    status: "Production",
    year: "2024",
    summary:
      "A QR-code-based restaurant ordering platform that replaces paper menus with a digital ordering experience, featuring real-time order tracking, admin dashboard, and inventory management.",
    problem:
      "Restaurant staff waste time taking orders manually and managing paper menus that go out of date. Customers have poor visibility into order status. Owners lack real-time data on what is being ordered.",
    solution:
      "Built a multi-user system with three distinct roles — customer (QR scan → browse → order), kitchen (live order queue), admin (menu management, analytics). All three views share a single PostgreSQL database with real-time updates via polling.",
    architecture: [
      {
        layer: "Frontend",
        items: ["React", "TypeScript", "Responsive UI"],
      },
      {
        layer: "Backend",
        items: ["Node.js", "Express", "REST APIs", "JWT Authentication"],
      },
      {
        layer: "Database",
        items: ["PostgreSQL", "Normalised Menu + Order Schema"],
      },
    ],
    tech: [
      { name: "React", category: "Frontend" },
      { name: "TypeScript", category: "Language" },
      { name: "Node.js", category: "Backend" },
      { name: "Express", category: "Backend" },
      { name: "PostgreSQL", category: "Database" },
      { name: "JWT", category: "Auth" },
      { name: "REST APIs", category: "Backend" },
    ],
    features: [
      "QR code generation per table for direct menu access",
      "Digital menu with categories, items, and pricing",
      "Real-time order tracking for customers",
      "Kitchen display system with order queue",
      "Admin dashboard for menu CRUD and analytics",
      "Multi-role authentication (customer / kitchen / admin)",
    ],
    challenges: [
      {
        problem: "Designing a database schema that supports menus with categories, items, modifiers, and orders at scale.",
        solution: "Designed a fully normalised schema with separate tables for menu categories, items, order headers, and order line items. Foreign key constraints ensure data integrity across all operations.",
      },
    ],
    lessons: [
      "Designing for multiple user roles from day one avoids painful refactoring later.",
      "REST API design (resource-based routes, proper status codes) matters even for internal-only APIs.",
      "PostgreSQL's relational model handles multi-table queries for dashboards much more naturally than NoSQL alternatives.",
    ],
    future: [
      "Real-time updates via WebSockets",
      "Payment integration",
      "Analytics dashboard with charts",
      "Multi-restaurant support",
    ],
    github: "#",
    demo: "#",
    highlight: false,
  },
  {
    slug: "flowguard",
    title: "FlowGuard",
    category: "Workflow Monitoring Platform",
    status: "In Progress",
    year: "2024",
    summary:
      "A monitoring platform for automation workflows that provides operational dashboards and lays the groundwork for alerting, incident tracking, and operational visibility.",
    problem:
      "Automation workflows (scripts, scheduled jobs, data pipelines) fail silently. Without monitoring, failures go undetected until they cause downstream problems. Most monitoring tools are too complex for small automation setups.",
    solution:
      "Built a lightweight monitoring frontend with a modular component architecture. Workflows register their status via a REST API, and the dashboard visualises execution history, failure rates, and current state at a glance.",
    architecture: [
      { layer: "Frontend", items: ["React", "TypeScript", "Modular Dashboard UI"] },
      { layer: "Backend", items: ["Node.js", "REST APIs"] },
      { layer: "Data", items: ["In-memory state (v1)", "PostgreSQL (planned)"] },
    ],
    tech: [
      { name: "React", category: "Frontend" },
      { name: "TypeScript", category: "Language" },
      { name: "Node.js", category: "Backend" },
      { name: "REST APIs", category: "Backend" },
      { name: "Chart.js", category: "Visualisation" },
    ],
    features: [
      "Workflow registration and status reporting API",
      "Live dashboard with execution timeline",
      "Pass / fail / running status indicators",
      "Extensible component architecture",
      "Alert threshold configuration (designed, not yet wired)",
    ],
    challenges: [
      {
        problem: "Designing a dashboard component architecture that is extensible — new widget types should not require rewiring existing code.",
        solution: "Built a widget registry pattern where each dashboard card is a self-contained component registered by type. Adding a new card type means creating a new component and registering it — existing cards are untouched.",
      },
    ],
    lessons: [
      "Designing for extensibility from the beginning is much cheaper than refactoring for it later.",
      "Dashboard UIs benefit enormously from a consistent visual language — spacing, colour, and typography systems applied uniformly.",
    ],
    future: [
      "Persistent storage with PostgreSQL",
      "Email and webhook alerting",
      "Historical execution graphs",
      "Multi-user access control",
    ],
    github: "#",
    demo: null,
    highlight: false,
  },
  {
    slug: "remote-jobs-platform",
    title: "Remote Jobs Platform",
    category: "Job Discovery Platform",
    status: "Production",
    year: "2023",
    summary:
      "A responsive application for discovering remote software engineering opportunities, featuring intelligent filtering, reusable UI components, and an optimised search experience.",
    problem:
      "Remote job listings are scattered across multiple platforms with inconsistent filtering, poor mobile experiences, and cluttered interfaces that make discovery slow.",
    solution:
      "Built a focused, fast React application that aggregates job listings and provides clean category filtering, search, and a responsive layout. Priority was given to UI component reusability and a smooth filtering experience.",
    architecture: [
      { layer: "Frontend", items: ["React", "TypeScript", "Tailwind CSS"] },
      { layer: "Data", items: ["Static JSON + API Integration (planned)"] },
    ],
    tech: [
      { name: "React", category: "Frontend" },
      { name: "TypeScript", category: "Language" },
      { name: "Tailwind CSS", category: "Styling" },
    ],
    features: [
      "Category and location filtering",
      "Keyword search with debounced input",
      "Responsive card-based job listing layout",
      "Reusable filter chip and card components",
      "Fast client-side filtering with no network round trips",
    ],
    challenges: [
      {
        problem: "Making filters feel instant without backend search infrastructure.",
        solution: "Implemented client-side filtering with debounced search input, so filtering happens in-memory at 60fps without any API calls during interaction.",
      },
    ],
    lessons: [
      "Client-side filtering is highly effective for data sets under a few thousand items and produces a much snappier UX than server-round-trip search.",
      "Component reusability — building a single JobCard used everywhere — dramatically speeds up future iteration.",
    ],
    future: [
      "Live API integration with job board APIs",
      "Save and bookmark functionality",
      "Email alerts for new matching jobs",
    ],
    github: "#",
    demo: "#",
    highlight: false,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
