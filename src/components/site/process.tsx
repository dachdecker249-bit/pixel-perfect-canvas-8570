import { Reveal } from "@/components/site/reveal";
import { useReveal } from "@/hooks/use-reveal";
import { processSteps } from "@/config/site";
import { cn } from "@/lib/utils";

export function Process() {
  const { ref, shown } = useReveal<HTMLDivElement>();

  return (
    <section className="bg-surface py-24 md:py-32">
      <div className="section-x mx-auto max-w-7xl">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Ablauf</p>
          <h2 className="mt-5 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-[1.05]">
            So läuft Ihr Projekt ab
          </h2>
        </Reveal>

        <div ref={ref} className="relative mt-16">
          {/* Linie: horizontal ab lg, sonst vertikal */}
          <span className="absolute left-[1.35rem] top-2 h-[calc(100%-1rem)] w-px bg-border lg:left-0 lg:top-[1.35rem] lg:h-px lg:w-full" />
          <span
            className={cn(
              "absolute left-[1.35rem] top-2 w-px origin-top bg-brand transition-transform duration-1500 ease-[var(--ease-out-soft)] lg:left-0 lg:top-[1.35rem] lg:h-px lg:w-full lg:origin-left",
              shown ? "scale-y-100 lg:scale-x-100" : "scale-y-0 lg:scale-x-0",
            )}
            style={{ height: "calc(100% - 1rem)" }}
          />

          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-8">
            {processSteps.map((step, i) => (
              <li
                key={step.number}
                style={{ transitionDelay: `${i * 140}ms` }}
                className={cn(
                  "relative pl-16 transition-all duration-700 ease-[var(--ease-out-soft)] lg:pl-0 lg:pr-6",
                  shown ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0",
                )}
              >
                <span className="absolute left-0 top-0 flex size-11 items-center justify-center rounded-full bg-ink font-display text-sm font-bold text-ink-foreground lg:relative lg:mb-6">
                  {step.number}
                </span>
                <h3 className="font-display text-xl font-bold">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
