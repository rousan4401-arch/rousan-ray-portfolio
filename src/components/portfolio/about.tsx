import { about } from "@/data/portfolio";
import { Reveal } from "./reveal";
import { PlaceholderTag, Section } from "./section";

export function About() {
  return (
    <Section id="about" eyebrow="01 — About" title="About me">
      <Reveal className="max-w-3xl space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p className="flex flex-wrap items-center gap-3 rounded-lg border border-dashed border-border p-4 text-sm">
          <PlaceholderTag />
          {about.placeholderNote}
        </p>
      </Reveal>
    </Section>
  );
}
