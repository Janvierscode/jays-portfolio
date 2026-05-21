import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, Clock3 } from "lucide-react";

import { ReadingProgress } from "@/components/blog/reading-progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getBlogPostBySlug, getPortfolioData } from "@/lib/content/get-portfolio-data";

export async function generateStaticParams() {
  const data = await getPortfolioData();
  return data.blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: post.coverImage ? [post.coverImage] : undefined
    }
  };
}

export default async function BlogPostPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="section-shell py-12 sm:py-20">
      <ReadingProgress />
      <Button asChild variant="ghost" className="mb-8">
        <Link href="/blog">
          <ArrowLeft className="size-4" />
          Insights
        </Link>
      </Button>
      <header className="mx-auto max-w-3xl text-center">
        <Badge>{post.category}</Badge>
        <h1 className="mt-5 text-balance text-4xl font-semibold tracking-normal sm:text-6xl">
          {post.title}
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">{post.excerpt}</p>
        <div className="mt-6 flex items-center justify-center gap-3 text-sm text-muted-foreground">
          <span>{new Date(post.publishedAt).toLocaleDateString("en", { month: "long", day: "numeric", year: "numeric" })}</span>
          <span>-</span>
          <span className="flex items-center gap-1">
            <Clock3 className="size-4" />
            {post.readingMinutes} min read
          </span>
        </div>
      </header>

      <div className="article-content mx-auto mt-14 max-w-3xl rounded-xl border border-border/70 bg-card/55 p-6 sm:p-10">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.body}</ReactMarkdown>
      </div>
    </article>
  );
}
