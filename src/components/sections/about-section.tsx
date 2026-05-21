import { Cpu, Orbit, ShieldCheck, Zap } from "lucide-react";

import { AnimatedSection } from "@/components/sections/animated-section";
import { SectionHeading } from "@/components/sections/section-heading";
import { Badge } from "@/components/ui/badge";
import type { PortfolioData } from "@/types/content";

const qualities = [
  {
    icon: Zap,
    title: "Fast product intuition",
    text: "Turns ambiguous ideas into crisp product systems, launch plans, and polished interfaces."
  },
  {
    icon: Cpu,
    title: "AI-native engineering",
    text: "Builds retrieval, assistants, automation, and intelligent workflows with production guardrails."
  },
  {
    icon: Orbit,
    title: "Cinematic interaction",
    text: "Uses 3D, motion, depth, and pacing to make technical products feel memorable."
  },
  {
    icon: ShieldCheck,
    title: "Production discipline",
    text: "Balances ambition with accessibility, performance, security, and maintainable architecture."
  }
];

export function AboutSection({ data }: { data: PortfolioData }) {
  return (
    <AnimatedSection id="about" className="scroll-mt-20">
      <div className="section-shell">
        <SectionHeading
          eyebrow="About"
          title="A rare blend of product strategy, frontend craft, and AI systems thinking."
          description={data.profile.summary}
        />

        <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="glass-panel rounded-xl p-6 sm:p-8">
            <p className="text-sm uppercase text-primary">
              Operating style
            </p>
            <p className="mt-6 text-balance text-3xl font-semibold leading-tight">
              I build products that look expensive, feel instant, and solve a real commercial problem.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {["AI products", "SaaS", "Design systems", "Dashboards", "3D web", "CMS"].map((item) => (
                <Badge key={item} variant="outline">
                  {item}
                </Badge>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {qualities.map((quality) => (
              <article key={quality.title} className="rounded-lg border border-border/70 bg-card/70 p-5">
                <quality.icon className="size-5 text-primary" />
                <h3 className="mt-5 text-lg font-semibold">{quality.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{quality.text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {data.profile.highlights.map((metric) => (
            <article key={metric.label} className="rounded-lg border border-border/70 bg-card/50 p-5">
              <div className="text-3xl font-semibold">{metric.value}</div>
              <h3 className="mt-2 text-sm font-medium">{metric.label}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{metric.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
