import { portfolioData } from "@/data/portfolio";
import type { CmsResource } from "@/lib/content/resources";

export type ResourceConfig = {
  key: CmsResource;
  label: string;
  description: string;
  template: Record<string, unknown>;
};

export const adminResources: ResourceConfig[] = [
  {
    key: "projects",
    label: "Projects",
    description: "Case studies, media, technologies, results, and project links.",
    template: portfolioData.projects[0] as unknown as Record<string, unknown>
  },
  {
    key: "experiences",
    label: "Experience",
    description: "Roles, companies, achievements, and technologies.",
    template: portfolioData.experiences[0] as unknown as Record<string, unknown>
  },
  {
    key: "skills",
    label: "Skills",
    description: "Categorized skills and proficiency levels.",
    template: portfolioData.skills[0] as unknown as Record<string, unknown>
  },
  {
    key: "certifications",
    label: "Certifications",
    description: "Credentials and certificate links.",
    template: portfolioData.certifications[0] as unknown as Record<string, unknown>
  },
  {
    key: "testimonials",
    label: "Testimonials",
    description: "Quotes and client proof.",
    template: portfolioData.testimonials[0] as unknown as Record<string, unknown>
  },
  {
    key: "blog_posts",
    label: "Blog posts",
    description: "Markdown articles with SEO fields and tags.",
    template: portfolioData.blogPosts[0] as unknown as Record<string, unknown>
  },
  {
    key: "achievements",
    label: "Achievements",
    description: "Awards, metrics, and notable milestones.",
    template: portfolioData.achievements[0] as unknown as Record<string, unknown>
  },
  {
    key: "timeline_events",
    label: "Timeline",
    description: "Career, education, project, and award timeline entries.",
    template: portfolioData.timeline[0] as unknown as Record<string, unknown>
  },
  {
    key: "chatbot_knowledge",
    label: "Chatbot knowledge",
    description: "Custom knowledge snippets used by the AI assistant.",
    template: portfolioData.chatbotKnowledge[0] as unknown as Record<string, unknown>
  },
  {
    key: "resume_assets",
    label: "Resume",
    description: "Resume title, URL, and updated timestamp.",
    template: portfolioData.resume as unknown as Record<string, unknown>
  },
  {
    key: "contact_profiles",
    label: "Contact",
    description: "Email, booking URL, socials, and availability details.",
    template: portfolioData.contact as unknown as Record<string, unknown>
  },
  {
    key: "social_links",
    label: "Social links",
    description: "External links shown across the portfolio.",
    template: portfolioData.contact.socialLinks[0] as unknown as Record<string, unknown>
  },
  {
    key: "project_tasks",
    label: "Project tasks",
    description: "Internal project management tasks for the admin dashboard.",
    template: {
      title: "Design homepage polish pass",
      projectSlug: "aurora-command",
      status: "todo",
      priority: "high",
      dueDate: "2026-06-01",
      notes: "Use this table as a light project management system."
    }
  }
];

