import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";

import { AnimatedSection } from "@/components/sections/animated-section";
import { SectionHeading } from "@/components/sections/section-heading";
import { Badge } from "@/components/ui/badge";
import type { BlogPost } from "@/types/content";

export function BlogPreviewSection({ posts }: { posts: BlogPost[] }) {
  return (
    <AnimatedSection>
      <div className="section-shell">
        <SectionHeading
          eyebrow="Insights"
          title="Writing about AI products, design engineering, performance, and premium web craft."
          align="center"
        />
        <div className="grid gap-4 md:grid-cols-2">
          {posts.slice(0, 2).map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group rounded-xl border border-border/70 bg-card/55 p-6 transition-all hover:-translate-y-1 hover:border-primary/50"
            >
              <div className="flex items-center justify-between gap-4">
                <Badge variant="outline">{post.category}</Badge>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock3 className="size-3" />
                  {post.readingMinutes} min
                </span>
              </div>
              <h3 className="mt-6 text-2xl font-semibold">{post.title}</h3>
              <p className="mt-3 leading-7 text-muted-foreground">{post.excerpt}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm text-primary">
                Read insight
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

