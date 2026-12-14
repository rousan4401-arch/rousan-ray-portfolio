import { skillGroups } from "@/data/portfolio";
import { Reveal } from "./reveal";
import { Section } from "./section";

export function Skills() {
  return (
    <Section id="skills" eyebrow="03 — Skills" title="Skills">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => (
          <Reveal key={group.title} delay={index * 100}>
            <article className="surface-card h-full p-6">
              <h3 className="font-display text-lg font-semibold">{group.title}</h3>
              <ul className="mt-5 space-y-2.5">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-background/60 px-4 py-2.5 text-sm"
                  >
                    {skill.name}
                    {skill.level && (
                      <span className="rounded-full bg-primary/15 px-2.5 py-0.5 text-xs font-medium text-primary-glow">
                        {skill.level}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
