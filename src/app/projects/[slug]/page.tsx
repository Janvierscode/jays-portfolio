import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getPortfolioData, getProjectBySlug } from "@/lib/content/get-portfolio-data";

export async function generateStaticParams() {
  const data = await getPortfolioData();
  return data.projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return {};
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: project.media[0]?.url ? [project.media[0].url] : undefined
    }
  };
}

export default async function ProjectDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article>
      <section className="section-shell py-12 sm:py-20">
        <Button asChild variant="ghost" className="mb-8">
          <Link href="/projects">
            <ArrowLeft className="size-4" />
            Projects
          </Link>
        </Button>

        <div className="grid gap-10 lg:grid-cols-[0.62fr_0.38fr] lg:items-end">
          <div>
            <Badge>{project.eyebrow}</Badge>
            <h1 className="mt-5 text-balance text-5xl font-semibold tracking-normal sm:text-7xl">
              {project.title}
            </h1>
            <p className="mt-6 max-w-3xl text-xl leading-8 text-muted-foreground">
              {project.longDescription}
            </p>
          </div>

          <aside className="rounded-xl border border-border/70 bg-card/55 p-6">
            <dl className="grid gap-4 text-sm">
              <Meta label="Role" value={project.role} />
              <Meta label="Timeline" value={project.timeline} />
              <Meta label="Year" value={project.year} />
              <Meta label="Status" value={project.status} />
            </dl>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.links.map((link) => (
                <Button key={link.href} asChild variant="outline" size="sm">
                  <a href={link.href}>
                    {link.label}
                    <ArrowUpRight className="size-4" />
                  </a>
                </Button>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="section-shell pb-16">
        <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-border/70 bg-card">
          {project.media[0]?.url ? (
            <Image
              src={project.media[0].url}
              alt={project.media[0].alt || project.title}
              fill
              sizes="100vw"
              priority
              className="object-cover"
            />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
        </div>
      </section>

      <section className="section-shell grid gap-5 pb-24 lg:grid-cols-3">
        <div className="rounded-xl border border-border/70 bg-card/55 p-6">
          <h2 className="text-xl font-semibold">Challenge</h2>
          <ul className="mt-5 space-y-3 text-sm leading-6 text-muted-foreground">
            {project.challenges.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-border/70 bg-card/55 p-6">
          <h2 className="text-xl font-semibold">Solution</h2>
          <ul className="mt-5 space-y-3 text-sm leading-6 text-muted-foreground">
            {project.solutions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-border/70 bg-card/55 p-6">
          <h2 className="text-xl font-semibold">Results</h2>
          <div className="mt-5 grid gap-3">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="rounded-md bg-muted/45 p-4">
                <div className="text-2xl font-semibold text-primary">{metric.value}</div>
                <div className="text-sm text-muted-foreground">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-border/60 pb-3 last:border-0 last:pb-0">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  );
}
