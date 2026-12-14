import { Award, Maximize2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { achievements } from "@/data/portfolio";
import { Reveal } from "./reveal";
import { Chip, Section } from "./section";

export function Achievements() {
  return (
    <Section id="achievements" eyebrow="06 — Achievements" title="Achievements & Workshops">
      <div className="max-w-3xl space-y-5">
        {achievements.map((item) => (
          <Reveal key={item.title}>
            <article className="surface-card overflow-hidden">
              {item.certificate && (
                <Dialog>
                  <DialogTrigger className="group relative block w-full cursor-zoom-in border-b border-border bg-background">
                    <img
                      src={item.certificate}
                      alt={`${item.award} — ${item.title}`}
                      loading="lazy"
                      className="max-h-96 w-full object-contain"
                    />
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-2 rounded-full border border-border bg-background/85 px-3 py-1.5 text-xs font-medium backdrop-blur-sm transition-colors group-hover:text-primary-glow">
                      <Maximize2 className="size-3.5" aria-hidden />
                      View full size
                    </span>
                  </DialogTrigger>
                  <DialogContent className="max-h-[92vh] max-w-5xl overflow-auto p-4 sm:p-6">
                    <DialogTitle>{item.award}</DialogTitle>
                    <DialogDescription>
                      {item.title} · {item.organiser}
                    </DialogDescription>
                    <img src={item.certificate} alt="" className="w-full rounded-md" />
                  </DialogContent>
                </Dialog>
              )}
              <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 p-6 sm:p-8">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary-glow">
                  <Award className="size-6" aria-hidden />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-semibold sm:text-xl">{item.title}</h3>
                  <p className="mt-1 text-muted-foreground">Organised by {item.organiser}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Chip accent>{item.award}</Chip>
                    <Chip>{item.event}</Chip>
                    <Chip>{item.date}</Chip>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
