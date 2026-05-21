import { Progress } from "@/components/ui/progress";
import { AnimatedSection } from "@/components/sections/animated-section";
import { SectionHeading } from "@/components/sections/section-heading";
import type { Skill } from "@/types/content";

export function SkillsSection({ skills }: { skills: Skill[] }) {
  const categories = Array.from(new Set(skills.map((skill) => skill.category)));

  return (
    <AnimatedSection>
      <div className="section-shell">
        <SectionHeading
          eyebrow="Skills"
          title="A technical stack tuned for premium, scalable, AI-enabled products."
          description="The portfolio CMS can update these categories, proficiency levels, and highlighted technologies without code changes."
          align="center"
        />

        <div className="grid gap-4 lg:grid-cols-2">
          {categories.map((category) => (
            <article key={category} className="rounded-xl border border-border/70 bg-card/55 p-5 backdrop-blur">
              <h3 className="text-lg font-semibold">{category}</h3>
              <div className="mt-5 grid gap-4">
                {skills
                  .filter((skill) => skill.category === category)
                  .map((skill) => (
                    <div key={skill.id}>
                      <div className="mb-2 flex items-center justify-between gap-4 text-sm">
                        <span>{skill.name}</span>
                        <span className="text-muted-foreground">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} />
                    </div>
                  ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}

