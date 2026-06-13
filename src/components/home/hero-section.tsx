"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Download, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { useEffect, useRef } from "react";

import { Badge } from "@/components/ui/badge";
import { MagneticLink } from "@/components/home/magnetic-link";
import type { PortfolioData } from "@/types/content";

const HeroScene = dynamic(() => import("@/components/three/hero-scene"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full place-items-center text-sm text-muted-foreground">
      Initializing visual system...
    </div>
  )
});

export function HeroSection({ data }: { data: PortfolioData }) {
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!headlineRef.current || reducedMotion) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        "[data-hero-line]",
        { y: 36, opacity: 0, filter: "blur(12px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1,
          ease: "power4.out",
          stagger: 0.11
        }
      );
    }, headlineRef);

    return () => context.revert();
  }, [reducedMotion]);

  return (
    <section className="relative min-h-[calc(100vh-4rem)] overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,hsl(var(--background))_92%)]" />
      <div className="absolute inset-x-0 top-12 h-72 bg-[linear-gradient(100deg,transparent,hsl(var(--primary)/0.12),hsl(var(--accent)/0.08),transparent)] blur-2xl" />

      <div className="section-shell relative z-10 grid min-h-[calc(100vh-4rem)] items-center gap-10 pb-44 pt-10 sm:py-12 lg:grid-cols-[1.02fr_0.98fr]">
        <div className="pt-10">
          <Badge>
            <Sparkles className="mr-1 size-3" />
            {data.profile.availability}
          </Badge>

          <h1
            ref={headlineRef}
            className="mt-6 text-balance text-5xl font-semibold leading-[0.94] tracking-normal sm:text-7xl lg:text-8xl"
          >
            <span data-hero-line className="block">
              {data.profile.name}
            </span>
            <span data-hero-line className="block text-muted-foreground">
              builds cinematic
            </span>
            <span data-hero-line className="block bg-gradient-to-r from-primary via-foreground to-accent bg-clip-text text-transparent">
              AI products.
            </span>
          </h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.7 }}
            className="mt-6 max-w-2xl text-balance text-lg leading-8 text-muted-foreground sm:text-xl"
          >
            {data.profile.heroStatement}
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ delay: 0.58, duration: 0.7 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <MagneticLink href="/projects">
              View signature work
              <ArrowUpRight className="size-4" />
            </MagneticLink>
            <MagneticLink href={data.resume.url} variant="luxury">
              <Download className="size-4" />
              Download resume
            </MagneticLink>
          </motion.div>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {data.profile.highlights.map((metric) => (
              <motion.div
                key={metric.label}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ delay: 0.72, duration: 0.6 }}
                className="rounded-lg border border-border/60 bg-card/50 p-4 backdrop-blur"
              >
                <div className="text-2xl font-semibold">{metric.value}</div>
                <div className="mt-1 text-xs text-muted-foreground">{metric.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.92 }}
          animate={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
          transition={{ delay: 0.35, duration: 1 }}
          className="relative min-h-[420px] overflow-hidden rounded-xl border border-border/50 bg-[linear-gradient(150deg,hsl(var(--primary)/0.16),transparent_42%),linear-gradient(135deg,hsl(var(--card)/0.56),hsl(var(--card)/0.22))] shadow-2xl backdrop-blur-xl lg:min-h-[650px]"
        >
          <div className="absolute inset-x-8 top-8 z-10 flex items-center justify-between text-xs text-muted-foreground">
            <span>Neural interface</span>
            <span>Live depth field</span>
          </div>
          <HeroScene />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_70%,hsl(var(--background)/0.86))]" />
        </motion.div>
      </div>

      <Link
        href="#about"
        className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-border/70 bg-background/50 px-4 py-2 text-xs text-muted-foreground backdrop-blur transition-colors hover:text-foreground md:flex"
      >
        Scroll
        <ArrowDown className="size-3.5" />
      </Link>
    </section>
  );
}
