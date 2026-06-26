import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PersonSchema, WebSiteSchema } from "@/components/seo/json-ld";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://satyamkumar.dev"),
  title: {
    default: "Satyam Kumar | Software Engineer",
    template: "%s | Satyam Kumar",
  },
  description:
    "Final-year Computer Science Engineering student building scalable web applications, backend systems, and AI-powered software. Open to Software Engineering opportunities.",
  keywords: [
    "Satyam Kumar",
    "Software Engineer",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Python",
    "Backend Engineer",
    "AI Developer",
    "Portfolio",
  ],
  authors: [{ name: "Satyam Kumar", url: "https://satyamkumar.dev" }],
  creator: "Satyam Kumar",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://satyamkumar.dev",
    siteName: "Satyam Kumar",
    title: "Satyam Kumar | Software Engineer",
    description:
      "Building scalable web applications, backend systems, and AI-powered software with modern engineering practices.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Satyam Kumar | Software Engineer",
    description:
      "Building scalable web applications, backend systems, and AI-powered software.",
    creator: "@satyamkumar",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://satyamkumar.dev",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <PersonSchema />
        <WebSiteSchema />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider delay={0}>
            {children}
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
