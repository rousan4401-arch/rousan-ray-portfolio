import { about } from "@/data/portfolio";
import { Reveal } from "./reveal";
import { Section } from "./section";

export function About() {
  return (
    <Section id="about" eyebrow="01 — About" title="About Me">
      <Reveal className="max-w-3xl space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </Reveal>
    </Section>
  );
}
