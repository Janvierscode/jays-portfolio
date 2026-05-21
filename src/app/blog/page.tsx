import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, Clock3 } from "lucide-react";

import { SectionHeading } from "@/components/sections/section-heading";
import { Badge } from "@/components/ui/badge";
import { getPortfolioData } from "@/lib/content/get-portfolio-data";

export const metadata: Metadata = {
  title: "Blog and Insights",
  description:
    "AI product, design engineering, frontend performance, and product craft writing."
};

export default async function BlogPage() {
  const data = await getPortfolioData();

  return (
    <section className="section-shell py-20 sm:py-28">
      <SectionHeading
        eyebrow="Insights"
        title="Notes from the edge of AI products, design engineering, and premium web craft."
        description="Markdown-supported writing that can be managed from the admin dashboard and indexed for SEO."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {data.blogPosts.map((post) => (
          <Link
            key={post.id}
            href={`/blog/${post.slug}`}
            className="group rounded-xl border border-border/70 bg-card/55 p-6 transition-all hover:-translate-y-1 hover:border-primary/50"
          >
            <div className="flex items-center justify-between gap-4">
              <Badge variant="outline">{post.category}</Badge>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock3 className="size-3" />
                {post.readingMinutes} min read
              </span>
            </div>
            <h2 className="mt-6 text-2xl font-semibold">{post.title}</h2>
            <p className="mt-3 leading-7 text-muted-foreground">{post.excerpt}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm text-primary">
              Read article
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

