import { MessagesSquare, Map, FileText, HardHat } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { useReveal } from "@/hooks/use-reveal";
import { processSteps } from "@/config/site";
import { cn } from "@/lib/utils";

const stepIcons = [MessagesSquare, Map, FileText, HardHat];

export function Process() {
  const { ref, shown } = useReveal<HTMLOListElement>();

  return (
    <section className="bg-surface py-24 md:py-32">
      <div className="section-x mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center">Ablauf</p>
          <h2 className="mt-5 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold uppercase leading-[1.05] tracking-tight">
            So läuft Ihr <span className="text-brand">Projekt</span> ab
          </h2>
          <span className="mx-auto mt-5 block h-1.5 w-24 bg-brand" />
        </Reveal>

        <ol ref={ref} className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, i) => {
            const Icon = stepIcons[i] ?? MessagesSquare;
            return (
              <li
                key={step.number}
                style={{ transitionDelay: `${i * 120}ms` }}
                className={cn(
                  "group relative border border-border bg-card p-8 shadow-sm transition-all duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1 hover:shadow-xl",
                  shown ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0",
                )}
              >
                <div className="mb-6 flex items-start justify-between">
                  <span className="font-display text-6xl font-black leading-none text-border transition-colors group-hover:text-brand/15">
                    {step.number}
                  </span>
                  <span className="flex size-12 items-center justify-center bg-brand text-brand-foreground">
                    <Icon className="size-6" strokeWidth={1.8} />
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold uppercase tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                <span className="absolute bottom-0 left-0 h-1 w-0 bg-brand transition-all duration-500 group-hover:w-full" />
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
