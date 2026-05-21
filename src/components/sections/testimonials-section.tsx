import { Quote } from "lucide-react";

import { AnimatedSection } from "@/components/sections/animated-section";
import { SectionHeading } from "@/components/sections/section-heading";
import type { Testimonial } from "@/types/content";

export function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <AnimatedSection>
      <div className="section-shell">
        <SectionHeading
          eyebrow="Proof"
          title="Trusted for taste, technical quality, and calm execution under ambitious constraints."
          align="center"
        />

        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article key={testimonial.id} className="rounded-xl border border-border/70 bg-card/55 p-6">
              <Quote className="size-6 text-primary" />
              <p className="mt-6 text-balance leading-7 text-muted-foreground">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div className="mt-6">
                <h3 className="font-semibold">{testimonial.author}</h3>
                <p className="text-sm text-muted-foreground">
                  {testimonial.role}, {testimonial.company}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
