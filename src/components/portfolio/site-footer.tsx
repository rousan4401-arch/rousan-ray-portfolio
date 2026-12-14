import { Github, Linkedin } from "lucide-react";
import { githubUrl, linkedinUrl, profile } from "@/data/portfolio";

const links = [
  { label: "GitHub", href: githubUrl, Icon: Github },
  { label: "LinkedIn", href: linkedinUrl, Icon: Linkedin },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 px-5 py-10 text-center sm:px-8 md:flex-row md:justify-between md:text-left">
        <div>
          <p className="font-display font-semibold">Designed &amp; Built by {profile.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {links.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
            >
              <Icon className="size-4" aria-hidden />
              {label}
            </a>
          ))}
          <a
            href="#top"
            className="px-2 text-sm text-muted-foreground transition-colors hover:text-primary-glow"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
