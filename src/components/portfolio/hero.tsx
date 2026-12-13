import { ArrowDown, ArrowRight, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroUniverse } from "@/components/universe/hero-universe";
import { profile } from "@/data/portfolio";
import { Reveal } from "./reveal";

export function Hero() {
  return (
    <section id="top" className="hero-backdrop relative overflow-hidden pt-16">
      <HeroUniverse />
      <Reveal className="relative px-5 pt-10 text-center sm:pt-14">
        <p className="text-gradient font-display text-xl font-semibold uppercase tracking-[0.3em] sm:text-3xl">
          {profile.title}
        </p>
      </Reveal>
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:pt-16 lg:pb-32">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            {profile.role} · {profile.universityShort}
          </p>
          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Hi, I'm <span className="text-gradient">{profile.name}</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {profile.intro}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg" className="glow-button group">
              <a href="#projects">
                View projects
                <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#contact">Contact me</a>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={150} className="justify-self-center lg:justify-self-end">
          <div className="avatar-ring relative size-72 rounded-full p-1 sm:size-80 lg:size-96 xl:size-[26rem]">
            {profile.photo ? (
              <img
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                width={720}
                height={720}
                fetchPriority="high"
                className="size-full rounded-full object-cover"
              />
            ) : (
              <div className="flex size-full flex-col items-center justify-center gap-3 rounded-full bg-card text-muted-foreground">
                <User className="size-16" strokeWidth={1} aria-hidden />
                <span className="font-mono text-xs uppercase tracking-widest">Your photo</span>
              </div>
            )}
          </div>
        </Reveal>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted-foreground transition-colors hover:text-primary lg:block"
      >
        <ArrowDown className="size-5 animate-bounce" />
      </a>
    </section>
  );
}
