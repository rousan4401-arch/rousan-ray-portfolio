import { Award, Presentation } from "lucide-react";
import { achievements } from "@/data/portfolio";
import { Reveal } from "./reveal";
import { PlaceholderTag, Section } from "./section";

export function Achievements() {
  return (
    <Section id="achievements" eyebrow="05 — Achievements" title="Achievements & workshops">
      <div className="grid gap-4 md:grid-cols-2">
        {achievements.map((item, index) => {
          const Icon = item.kind === "Workshop" ? Presentation : Award;
          return (
            <Reveal key={item.title} delay={index * 100}>
              <article className="surface-card grid h-full grid-cols-[auto_minmax(0,1fr)] gap-4 p-6">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-5" aria-hidden />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                      {item.kind}
                    </span>
                    {item.placeholder && <PlaceholderTag />}
                  </div>
                  <h3 className="mt-2 font-display text-lg font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
