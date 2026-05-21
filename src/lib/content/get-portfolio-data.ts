import { portfolioData } from "@/data/portfolio";
import { getSupabaseServerClient } from "@/lib/supabase/client";
import type { CmsResource, CmsRow } from "@/lib/content/resources";
import type {
  Achievement,
  BlogPost,
  Certification,
  ChatbotKnowledge,
  Experience,
  PortfolioData,
  Project,
  Skill,
  Testimonial,
  TimelineEvent
} from "@/types/content";

const resourceFallbacks = {
  projects: portfolioData.projects,
  experiences: portfolioData.experiences,
  skills: portfolioData.skills,
  certifications: portfolioData.certifications,
  testimonials: portfolioData.testimonials,
  blog_posts: portfolioData.blogPosts,
  achievements: portfolioData.achievements,
  timeline_events: portfolioData.timeline,
  chatbot_knowledge: portfolioData.chatbotKnowledge
};

async function fetchResource<T>(
  resource: CmsResource,
  fallback: T[]
): Promise<T[]> {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return fallback;
  }

  const { data, error } = await supabase
    .from(resource)
    .select("id, slug, title, data, published, sort_order, created_at, updated_at")
    .eq("published", true)
    .order("sort_order", { ascending: true });

  if (error || !data?.length) {
    return fallback;
  }

  return (data as CmsRow<T>[]).map((row) => ({
    ...row.data,
    id: String((row.data as { id?: string }).id || row.id),
    sortOrder: row.sort_order,
    published: row.published
  }));
}

export async function getPortfolioData(): Promise<PortfolioData> {
  const [
    projects,
    experiences,
    skills,
    certifications,
    testimonials,
    blogPosts,
    achievements,
    timeline,
    chatbotKnowledge
  ] = await Promise.all([
    fetchResource<Project>("projects", resourceFallbacks.projects),
    fetchResource<Experience>("experiences", resourceFallbacks.experiences),
    fetchResource<Skill>("skills", resourceFallbacks.skills),
    fetchResource<Certification>("certifications", resourceFallbacks.certifications),
    fetchResource<Testimonial>("testimonials", resourceFallbacks.testimonials),
    fetchResource<BlogPost>("blog_posts", resourceFallbacks.blog_posts),
    fetchResource<Achievement>("achievements", resourceFallbacks.achievements),
    fetchResource<TimelineEvent>("timeline_events", resourceFallbacks.timeline_events),
    fetchResource<ChatbotKnowledge>(
      "chatbot_knowledge",
      resourceFallbacks.chatbot_knowledge
    )
  ]);

  return {
    ...portfolioData,
    projects,
    experiences,
    skills,
    certifications,
    testimonials,
    blogPosts,
    achievements,
    timeline,
    chatbotKnowledge
  };
}

export async function getProjectBySlug(slug: string) {
  const data = await getPortfolioData();
  return data.projects.find((project) => project.slug === slug);
}

export async function getBlogPostBySlug(slug: string) {
  const data = await getPortfolioData();
  return data.blogPosts.find((post) => post.slug === slug);
}

