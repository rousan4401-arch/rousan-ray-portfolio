import { Briefcase } from "lucide-react";
import { experience } from "@/data/portfolio";
import { Reveal } from "./reveal";
import { Chip, Section } from "./section";

export function Experience() {
  return (
    <Section id="experience" eyebrow="05 — Experience" title="Professional Experience">
      <div className="max-w-3xl space-y-5">
        {experience.map((item) => (
          <Reveal key={item.role}>
            <article className="surface-card grid grid-cols-[auto_minmax(0,1fr)] gap-5 p-6 sm:p-8">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary-glow">
                <Briefcase className="size-6" aria-hidden />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-lg font-semibold sm:text-xl">{item.role}</h3>
                <div className="mt-3">
                  <Chip accent>{item.duration}</Chip>
                </div>
                <p className="mt-4 leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
