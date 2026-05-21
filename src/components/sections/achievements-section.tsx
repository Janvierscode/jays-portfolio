import { Award, Download, Trophy } from "lucide-react";

import { AnimatedSection } from "@/components/sections/animated-section";
import { SectionHeading } from "@/components/sections/section-heading";
import { Button } from "@/components/ui/button";
import type { Achievement, Certification } from "@/types/content";

export function AchievementsSection({
  achievements,
  certifications
}: {
  achievements: Achievement[];
  certifications: Certification[];
}) {
  return (
    <AnimatedSection>
      <div className="section-shell">
        <SectionHeading
          eyebrow="Credentials"
          title="Achievements and certifications that reinforce the craft."
          description="Certificates can be linked or downloaded from Supabase Storage once connected."
        />

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="grid gap-4">
            {achievements.map((achievement) => (
              <article key={achievement.id} className="flex gap-4 rounded-xl border border-border/70 bg-card/55 p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-md bg-primary/12 text-primary">
                  <Trophy className="size-5" />
                </span>
                <div>
                  <p className="text-sm text-muted-foreground">{achievement.date}</p>
                  <h3 className="mt-1 font-semibold">{achievement.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {achievement.description}
                  </p>
                </div>
                {achievement.metric ? (
                  <span className="ml-auto text-2xl font-semibold text-primary">
                    {achievement.metric}
                  </span>
                ) : null}
              </article>
            ))}
          </div>

          <div className="grid gap-4">
            {certifications.map((certification) => (
              <article key={certification.id} className="rounded-xl border border-border/70 bg-card/55 p-5">
                <Award className="size-5 text-accent" />
                <p className="mt-4 text-sm text-muted-foreground">
                  {certification.issuer} - {certification.issuedAt}
                </p>
                <h3 className="mt-2 text-xl font-semibold">{certification.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {certification.description}
                </p>
                {certification.certificateUrl ? (
                  <Button asChild variant="outline" size="sm" className="mt-4">
                    <a href={certification.certificateUrl}>
                      <Download className="size-4" />
                      Certificate
                    </a>
                  </Button>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
