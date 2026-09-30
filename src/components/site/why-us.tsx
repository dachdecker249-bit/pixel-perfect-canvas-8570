import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/reveal";
import { whyUs } from "@/config/site";
import roofer from "@/assets/dachdecker-arbeit.jpg";

export function WhyUs() {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="section-x mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          {/* PLATZHALTERBILD – später durch eigenes Teamfoto ersetzen */}
          <img
            src={roofer}
            alt="Dachdecker bei der fachgerechten Eindeckung eines Steildachs"
            width={1200}
            height={1504}
            loading="lazy"
            className="aspect-4/5 w-full rounded-sm object-cover shadow-[var(--shadow-card-hover)]"
          />
          <div className="absolute -bottom-6 -right-2 hidden bg-brand px-7 py-6 text-brand-foreground shadow-[var(--shadow-brand)] sm:block lg:-right-6">
            <p className="font-display text-2xl font-extrabold leading-none">Meister&shy;qualität</p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] opacity-85">
              in jedem Detail
            </p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <p className="eyebrow">Warum R&amp;P?</p>
          <h2 className="mt-5 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-[1.05]">
            Warum R&amp;P Bedachungen?
          </h2>

          <ul className="mt-8 space-y-3.5">
            {whyUs.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/10">
                  <Check className="size-3.5 text-brand" strokeWidth={3} />
                </span>
                <span className="text-[0.975rem] leading-relaxed text-foreground/85">{point}</span>
              </li>
            ))}
          </ul>

          <p className="mt-9 border-l-2 border-brand pl-5 font-display text-xl font-bold italic">
            „Qualität beginnt bei der Beratung."
          </p>

          <Button variant="ink" size="xl" className="mt-9" asChild>
            <a href="#kontakt">
              Jetzt Kontakt aufnehmen <ArrowRight className="size-4" />
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
