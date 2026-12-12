import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { projects } from "@/data/portfolio";
import { Reveal } from "./reveal";
import { PlaceholderTag, Section } from "./section";

export function Projects() {
  return (
    <Section id="projects" eyebrow="04 — Projects" title="Projects">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={index * 100}>
            <article className="surface-card flex h-full flex-col p-6">
              <div className="flex items-center justify-between gap-3">
                <FolderGit2 className="size-6 text-primary" aria-hidden />
                {project.placeholder && <PlaceholderTag />}
              </div>
              <h3 className="mt-6 font-display text-lg font-semibold">{project.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2 font-mono text-xs text-muted-foreground">
                {project.tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-border px-2.5 py-1">
                    {tag}
                  </li>
                ))}
              </ul>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-1 text-sm text-primary hover:underline"
                >
                  View project <ArrowUpRight className="size-4" />
                </a>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
