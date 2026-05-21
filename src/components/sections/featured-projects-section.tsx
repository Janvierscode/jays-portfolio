import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { AnimatedSection } from "@/components/sections/animated-section";
import { SectionHeading } from "@/components/sections/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Project } from "@/types/content";

export function FeaturedProjectsSection({ projects }: { projects: Project[] }) {
  const featured = projects.filter((project) => project.featured).slice(0, 2);

  return (
    <AnimatedSection>
      <div className="section-shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Selected work"
            title="Signature projects with strategy, systems, and polish in the same frame."
            description="Each project supports media, metrics, challenges, solutions, technologies, links, and full detail pages from the CMS."
            className="mb-0"
          />
          <Button asChild variant="outline" size="lg">
            <Link href="/projects">
              All projects
              <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {featured.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className="group overflow-hidden rounded-xl border border-border/70 bg-card/65 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_30px_90px_hsl(var(--primary)/0.12)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                {project.media[0]?.url ? (
                  <Image
                    src={project.media[0].url}
                    alt={project.media[0].alt || project.title}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : null}
                <div className="absolute inset-0 bg-gradient-to-t from-background/88 via-background/10 to-transparent" />
                <Badge className="absolute left-4 top-4">{project.eyebrow}</Badge>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-primary">{project.category} - {project.year}</p>
                    <h3 className="mt-2 text-2xl font-semibold">{project.title}</h3>
                  </div>
                  <ArrowUpRight className="size-5 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary" />
                </div>
                <p className="mt-4 leading-7 text-muted-foreground">{project.description}</p>
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {project.metrics.slice(0, 3).map((metric) => (
                    <div key={metric.label} className="rounded-md bg-muted/45 p-3">
                      <div className="font-semibold">{metric.value}</div>
                      <div className="mt-1 text-xs text-muted-foreground">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
