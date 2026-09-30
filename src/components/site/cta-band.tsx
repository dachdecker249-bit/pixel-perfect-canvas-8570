import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/reveal";
import { company } from "@/config/site";

export function CtaBand() {
  return (
    <section
      className="relative isolate overflow-hidden py-24 md:py-28"
      style={{ backgroundImage: "var(--gradient-ink)" }}
    >
      {/* Dezentes Dachsymbol als Gestaltungselement */}
      <svg
        viewBox="0 0 100 60"
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-72 w-72 opacity-[0.07]"
      >
        <path d="M50 4 98 40h-14L50 14 16 40H2L50 4Z" fill="var(--brand)" />
      </svg>

      <div className="section-x relative mx-auto flex max-w-7xl flex-col items-start gap-10 lg:flex-row lg:items-center lg:justify-between">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-[1.05] text-ink-foreground">
            Sie planen ein <span className="text-brand">neues Dach</span>?
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-foreground/70">
            Ob Reparatur, Sanierung oder Neubau – sprechen Sie mit uns über Ihr Projekt.
          </p>
        </Reveal>

        <Reveal delay={120} className="flex flex-wrap gap-3">
          <Button variant="brand" size="xl" asChild>
            <a href="#kontakt">
              Kostenlose Anfrage stellen <ArrowRight className="size-4" />
            </a>
          </Button>
          <Button variant="outlineLight" size="xl" asChild>
            <a href={company.phoneHref}>
              <Phone className="size-4" /> Anrufen
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
