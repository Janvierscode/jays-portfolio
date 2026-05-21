import { AboutSection } from "@/components/sections/about-section";
import { AchievementsSection } from "@/components/sections/achievements-section";
import { BlogPreviewSection } from "@/components/sections/blog-preview-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { FeaturedProjectsSection } from "@/components/sections/featured-projects-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { HeroSection } from "@/components/home/hero-section";
import { getPortfolioData } from "@/lib/content/get-portfolio-data";

export default async function HomePage() {
  const data = await getPortfolioData();

  return (
    <>
      <HeroSection data={data} />
      <AboutSection data={data} />
      <SkillsSection skills={data.skills} />
      <ExperienceSection experiences={data.experiences} timeline={data.timeline} />
      <FeaturedProjectsSection projects={data.projects} />
      <BlogPreviewSection posts={data.blogPosts} />
      <TestimonialsSection testimonials={data.testimonials} />
      <AchievementsSection
        achievements={data.achievements}
        certifications={data.certifications}
      />
      <ContactSection contact={data.contact} />
    </>
  );
}
