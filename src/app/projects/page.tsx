import type { Metadata } from "next";

import { ProjectsBrowser } from "@/components/projects/projects-browser";
import { SectionHeading } from "@/components/sections/section-heading";
import { getPortfolioData } from "@/lib/content/get-portfolio-data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Dynamic portfolio projects with case studies, technologies, media, metrics, challenges, and solutions."
};

export default async function ProjectsPage() {
  const data = await getPortfolioData();

  return (
    <section className="section-shell py-20 sm:py-28">
      <SectionHeading
        eyebrow="Work"
        title="A curated project system built for scanning, filtering, and deep case-study exploration."
        description="Every project can be edited from the admin studio and extended with media, links, metrics, challenges, solutions, role, timeline, and tags."
      />
      <ProjectsBrowser projects={data.projects} />
    </section>
  );
}

