import { GraduationCap } from "lucide-react";
import { education } from "@/data/portfolio";
import { Reveal } from "./reveal";
import { Section } from "./section";

export function Education() {
  return (
    <Section id="education" eyebrow="02 — Education" title="Education">
      <div className="space-y-4">
        {education.map((item) => (
          <Reveal key={item.degree}>
            <article className="surface-card grid grid-cols-[auto_minmax(0,1fr)] gap-5 p-6 sm:p-8">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <GraduationCap className="size-6" aria-hidden />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-lg font-semibold sm:text-xl">{item.degree}</h3>
                <p className="mt-1 text-muted-foreground">{item.institution}</p>
                <div className="mt-4 flex flex-wrap gap-2 font-mono text-xs">
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">
                    {item.status}
                  </span>
                  <span className="rounded-full border border-border px-3 py-1 text-muted-foreground">
                    {item.period}
                  </span>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
