import { ArrowUpRight, Github, Instagram, Linkedin, Mail, type LucideIcon } from "lucide-react";
import { socials, type SocialKind } from "@/data/portfolio";
import { Reveal } from "./reveal";
import { Section } from "./section";

const icons: Record<SocialKind, LucideIcon> = {
  email: Mail,
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
};

export function Contact() {
  return (
    <Section id="contact" eyebrow="06 — Contact" title="Let's connect">
      <Reveal>
        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Have a question or want to say hello? Reach me through any of these.
        </p>
      </Reveal>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {socials.map((social, index) => {
          const Icon = icons[social.kind];
          const body = (
            <>
              <Icon className="size-5 shrink-0 text-primary" aria-hidden />
              <span className="min-w-0">
                <span className="block text-sm font-medium">{social.label}</span>
                <span className="block truncate text-sm text-muted-foreground">
                  {social.handle}
                </span>
              </span>
              {social.href && (
                <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
              )}
            </>
          );
          const layout = "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 p-5";
          return (
            <li key={social.kind}>
              <Reveal delay={index * 100}>
                {social.href ? (
                  <a
                    href={social.href}
                    target={social.kind === "email" ? undefined : "_blank"}
                    rel="noreferrer"
                    className={`surface-card group ${layout}`}
                  >
                    {body}
                  </a>
                ) : (
                  <div className={`rounded-xl border border-dashed border-border ${layout}`}>
                    {body}
                  </div>
                )}
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
