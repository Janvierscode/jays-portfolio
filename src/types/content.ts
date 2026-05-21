export type LinkItem = {
  label: string;
  href: string;
  icon?: string;
};

export type Metric = {
  label: string;
  value: string;
  detail?: string;
};

export type MediaAsset = {
  type: "image" | "video" | "embed";
  url: string;
  alt?: string;
  poster?: string;
};

export type ProjectStatus = "concept" | "building" | "launched" | "archived";

export type Project = {
  id: string;
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  longDescription: string;
  category: string;
  status: ProjectStatus;
  featured: boolean;
  year: string;
  role: string;
  technologies: string[];
  tags: string[];
  media: MediaAsset[];
  links: LinkItem[];
  challenges: string[];
  solutions: string[];
  metrics: Metric[];
  timeline: string;
  sortOrder: number;
  published: boolean;
};

export type Experience = {
  id: string;
  company: string;
  role: string;
  location: string;
  start: string;
  end: string;
  summary: string;
  logo?: string;
  achievements: string[];
  technologies: string[];
  sortOrder: number;
  published: boolean;
};

export type Skill = {
  id: string;
  name: string;
  category: string;
  level: number;
  icon?: string;
  featured?: boolean;
  sortOrder: number;
  published: boolean;
};

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  issuedAt: string;
  credentialUrl?: string;
  certificateUrl?: string;
  description: string;
  sortOrder: number;
  published: boolean;
};

export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar?: string;
  sortOrder: number;
  published: boolean;
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  coverImage?: string;
  tags: string[];
  category: string;
  publishedAt: string;
  readingMinutes: number;
  sortOrder: number;
  published: boolean;
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
  date: string;
  metric?: string;
  sortOrder: number;
  published: boolean;
};

export type TimelineEvent = {
  id: string;
  title: string;
  description: string;
  date: string;
  kind: "career" | "education" | "project" | "award";
  sortOrder: number;
  published: boolean;
};

export type ContactProfile = {
  email: string;
  location: string;
  availability: string;
  timezone: string;
  calendarUrl?: string;
  socialLinks: LinkItem[];
};

export type ResumeAsset = {
  title: string;
  url: string;
  updatedAt: string;
};

export type ChatbotKnowledge = {
  id: string;
  topic: string;
  content: string;
  tags: string[];
  sortOrder: number;
  published: boolean;
};

export type PortfolioData = {
  profile: {
    name: string;
    role: string;
    tagline: string;
    summary: string;
    location: string;
    availability: string;
    avatarUrl?: string;
    heroStatement: string;
    highlights: Metric[];
  };
  contact: ContactProfile;
  resume: ResumeAsset;
  projects: Project[];
  experiences: Experience[];
  skills: Skill[];
  certifications: Certification[];
  testimonials: Testimonial[];
  blogPosts: BlogPost[];
  achievements: Achievement[];
  timeline: TimelineEvent[];
  chatbotKnowledge: ChatbotKnowledge[];
};

export type AnalyticsEvent = {
  id?: string;
  type: "page_view" | "cta_click" | "chat_opened" | "contact_submit" | "project_view";
  path: string;
  label?: string;
  referrer?: string;
  userAgent?: string;
  createdAt?: string;
};
