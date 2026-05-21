import { Building2, CalendarDays, MapPin } from "lucide-react";

import { AnimatedSection } from "@/components/sections/animated-section";
import { SectionHeading } from "@/components/sections/section-heading";
import { Badge } from "@/components/ui/badge";
import type { Experience, TimelineEvent } from "@/types/content";

export function ExperienceSection({
  experiences,
  timeline
}: {
  experiences: Experience[];
  timeline: TimelineEvent[];
}) {
  return (
    <AnimatedSection>
      <div className="section-shell">
        <SectionHeading
          eyebrow="Experience"
          title="Built across startup velocity, studio quality, and production-grade systems."
          description="Editable timeline and experience records make this section easy to keep current as your career evolves."
        />

        <div className="grid gap-8 lg:grid-cols-[0.62fr_0.38fr]">
          <div className="space-y-4">
            {experiences.map((experience) => (
              <article key={experience.id} className="rounded-xl border border-border/70 bg-card/65 p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="flex items-center gap-2 text-sm text-primary">
                      <Building2 className="size-4" />
                      {experience.company}
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold">{experience.role}</h3>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <p className="flex items-center gap-2">
                      <CalendarDays className="size-4" />
                      {experience.start} - {experience.end}
                    </p>
                    <p className="mt-1 flex items-center gap-2">
                      <MapPin className="size-4" />
                      {experience.location}
                    </p>
                  </div>
                </div>
                <p className="mt-5 leading-7 text-muted-foreground">{experience.summary}</p>
                <ul className="mt-5 grid gap-2 text-sm text-muted-foreground">
                  {experience.achievements.map((achievement) => (
                    <li key={achievement} className="rounded-md bg-muted/45 px-3 py-2">
                      {achievement}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {experience.technologies.map((technology) => (
                    <Badge key={technology} variant="outline">
                      {technology}
                    </Badge>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <aside className="rounded-xl border border-border/70 bg-card/50 p-6">
            <h3 className="text-lg font-semibold">Signal timeline</h3>
            <div className="mt-6 space-y-6">
              {timeline.map((event) => (
                <div key={event.id} className="relative pl-6">
                  <span className="absolute left-0 top-1.5 size-2 rounded-full bg-primary shadow-[0_0_18px_hsl(var(--primary)/0.6)]" />
                  <span className="text-xs uppercase text-muted-foreground">
                    {event.date}
                  </span>
                  <h4 className="mt-1 font-medium">{event.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{event.description}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </AnimatedSection>
  );
}
