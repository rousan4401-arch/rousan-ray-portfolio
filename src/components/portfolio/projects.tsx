import { ArrowUpRight, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/portfolio";
import { Reveal } from "./reveal";
import { Chip, Section } from "./section";

export function Projects() {
  return (
    <Section id="projects" eyebrow="04 — Projects" title="Projects">
      <div className="space-y-6">
        {projects.map((project) => (
          <Reveal key={project.title}>
            <article
              className={
                project.image
                  ? "surface-card grid overflow-hidden lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]"
                  : "surface-card overflow-hidden"
              }
            >
              {project.image && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${project.title} live website`}
                  className="group block overflow-hidden border-b border-border lg:border-r lg:border-b-0"
                >
                  <img
                    src={project.image}
                    alt={`Screenshot of the ${project.title} home page`}
                    width={1120}
                    height={700}
                    loading="lazy"
                    className="aspect-[16/10] size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </a>
              )}
              <div className="flex flex-col justify-center p-6 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary-glow">
                  {project.tagline}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold">{project.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{project.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li key={tag}>
                      <Chip>{tag}</Chip>
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button asChild className="lift-button">
                    <a href={project.liveUrl} target="_blank" rel="noreferrer">
                      Live Website
                      <ArrowUpRight aria-hidden />
                    </a>
                  </Button>
                  {project.repoUrl && (
                    <Button asChild variant="outline" className="lift-button">
                      <a href={project.repoUrl} target="_blank" rel="noreferrer">
                        <Github aria-hidden />
                        GitHub Repository
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
