export const cmsResources = [
  "projects",
  "experiences",
  "skills",
  "certifications",
  "testimonials",
  "blog_posts",
  "social_links",
  "resume_assets",
  "achievements",
  "timeline_events",
  "contact_profiles",
  "chatbot_knowledge",
  "project_tasks"
] as const;

export type CmsResource = (typeof cmsResources)[number];

export type CmsRow<T = Record<string, unknown>> = {
  id: string;
  slug?: string | null;
  title?: string | null;
  data: T;
  published: boolean;
  sort_order: number;
  created_at?: string;
  updated_at?: string;
};

