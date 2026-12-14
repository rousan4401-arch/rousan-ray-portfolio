import { ArrowRight, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { githubUrl, linkedinUrl, profile } from "@/data/portfolio";
import { Reveal } from "./reveal";

export function Hero() {
  return (
    <section id="top" className="hero-backdrop relative overflow-hidden pt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:py-28">
        <Reveal>
          <p className="font-mono text-sm text-primary-glow">Hello, I'm</p>
          <h1 className="mt-3 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <p className="text-gradient mt-4 inline-block font-display text-2xl font-semibold sm:text-3xl">
            {profile.title}
          </p>
          <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-sm font-medium text-foreground/85 sm:text-base">
            {profile.subtitle.map((item, index) => (
              <li key={item} className="flex items-center gap-3">
                {index > 0 && (
                  <span aria-hidden className="text-border-strong">
                    |
                  </span>
                )}
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {profile.intro}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg" className="lift-button group">
              <a href="#projects">
                View Projects
                <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="lift-button">
              <a href="#contact">Contact Me</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="lift-button">
              <a href={githubUrl} target="_blank" rel="noreferrer">
                <Github aria-hidden />
                GitHub
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="lift-button">
              <a href={linkedinUrl} target="_blank" rel="noreferrer">
                <Linkedin aria-hidden />
                LinkedIn
              </a>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={150} className="justify-self-center lg:justify-self-end">
          <div className="avatar-ring size-72 rounded-full p-1 sm:size-80 lg:size-96">
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width={720}
              height={720}
              fetchPriority="high"
              className="size-full rounded-full object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
