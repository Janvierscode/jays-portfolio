export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "Elite Portfolio",
  owner: process.env.NEXT_PUBLIC_OWNER_NAME || "Your Name",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  description:
    "A cinematic developer and designer portfolio with projects, writing, AI assistant, and live CMS editing.",
  keywords: [
    "portfolio",
    "software engineer",
    "product designer",
    "AI engineer",
    "full-stack developer",
    "creative technologist",
    "Next.js",
    "React",
    "Supabase",
    "Three.js"
  ],
  nav: [
    { label: "Work", href: "/projects" },
    { label: "Insights", href: "/blog" },
    { label: "Studio", href: "/admin" },
    { label: "Contact", href: "/#contact" }
  ],
  social: {
    github: process.env.NEXT_PUBLIC_GITHUB_USERNAME
      ? `https://github.com/${process.env.NEXT_PUBLIC_GITHUB_USERNAME}`
      : "https://github.com",
    linkedin: "https://linkedin.com",
    x: "https://x.com"
  }
};
