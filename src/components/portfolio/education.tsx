import { education } from "@/data/portfolio";
import { Reveal } from "./reveal";
import { Chip, Section } from "./section";

export function Education() {
  return (
    <Section id="education" eyebrow="02 — Education" title="Education">
      <ol className="relative max-w-3xl space-y-6 border-l border-border pl-8 sm:pl-10">
        {education.map((item) => {
          const current = item.stage === "Current";
          return (
            <li key={item.degree} className="relative">
              <span
                aria-hidden
                className={`absolute top-7 -left-8 size-3.5 -translate-x-1/2 rounded-full border-2 border-background sm:-left-10 ${
                  current ? "bg-primary ring-4 ring-primary/25" : "bg-muted-foreground"
                }`}
              />
              <Reveal>
                <article className="surface-card p-6">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary-glow">
                    {item.stage}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold sm:text-xl">
                    {item.degree}
                  </h3>
                  <p className="mt-1 text-muted-foreground">{item.institution}</p>
                  {item.campus && (
                    <p className="mt-0.5 text-sm text-muted-foreground">{item.campus}</p>
                  )}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.details.map((detail, index) => (
                      <Chip key={detail} accent={current && index === 0}>
                        {detail}
                      </Chip>
                    ))}
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
