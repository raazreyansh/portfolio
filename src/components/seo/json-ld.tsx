// JSON-LD structured data for SEO — Person + WebSite schemas

export function PersonSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Satyam Kumar",
    jobTitle: "Software Engineer",
    description:
      "Final-year Computer Science Engineering student building scalable web applications, backend systems, and AI-powered software.",
    url: "https://satyamkumar.dev",
    sameAs: [
      "https://github.com/satyamkumar",
      "https://linkedin.com/in/satyamkumar",
    ],
    knowsAbout: [
      "Software Engineering",
      "Full Stack Development",
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Python",
      "PostgreSQL",
      "Artificial Intelligence",
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "KK College of Engineering & Management",
    },
    worksFor: {
      "@type": "Organization",
      name: "Apollo Tyres",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function WebSiteSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Satyam Kumar | Software Engineer",
    url: "https://satyamkumar.dev",
    description:
      "Engineering portfolio of Satyam Kumar — Full Stack Developer, Backend Engineer, and AI Developer.",
    author: {
      "@type": "Person",
      name: "Satyam Kumar",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

interface ProjectSchemaProps {
  title: string;
  description: string;
  url: string;
  dateCreated: string;
}

export function ProjectSchema({ title, description, url, dateCreated }: ProjectSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: title,
    description,
    url,
    dateCreated,
    author: {
      "@type": "Person",
      name: "Satyam Kumar",
      url: "https://satyamkumar.dev",
    },
    applicationCategory: "WebApplication",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
