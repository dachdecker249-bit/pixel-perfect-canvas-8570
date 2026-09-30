import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-dach.jpg";

const badges = ["Meisterbetrieb", "Fachgerechte Ausführung", "Persönliche Beratung"];

export function Hero() {
  return (
    <section id="start" className="relative isolate min-h-[92svh] overflow-hidden bg-ink">
      {/* PLATZHALTERBILD – später durch eigenes Projektfoto ersetzen */}
      <img
        src={heroImage}
        alt="Modernes Steildach mit anthrazitfarbener Ziegeleindeckung"
        width={1920}
        height={1280}
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover [animation:kenburns_24s_ease-out_forwards]"
      />
      <div
        className="absolute inset-0"
        style={{ backgroundImage: "var(--gradient-hero-veil)" }}
      />

      <div className="section-x relative mx-auto flex min-h-[92svh] max-w-7xl items-center pb-20 pt-32">
        <div className="max-w-2xl">
          <p className="eyebrow animate-in fade-in slide-in-from-bottom-4 duration-700">
            Dach. Qualität. Vertrauen.
          </p>

          <h1 className="mt-6 font-display text-[clamp(2.6rem,7vw,4.75rem)] font-extrabold leading-[0.98] text-ink-foreground animate-in fade-in slide-in-from-bottom-6 duration-700">
            Das Dach.
            <br />
            <span className="text-brand">Unsere</span> Leidenschaft.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-foreground/75 animate-in fade-in slide-in-from-bottom-6 duration-1000">
            R&amp;P Bedachungen – Ihr Meisterbetrieb für Dach, Qualität und Vertrauen.
            Wir bauen nicht nur Dächer, wir schaffen Schutz für Ihr Zuhause.
          </p>

          <div className="mt-9 flex flex-wrap gap-3 animate-in fade-in slide-in-from-bottom-6 duration-1000">
            <Button variant="brand" size="xl" asChild>
              <a href="#kontakt">
                Kostenlose Anfrage <ArrowRight className="size-4" />
              </a>
            </Button>
            <Button variant="outlineLight" size="xl" asChild>
              <a href="#leistungen">Unsere Leistungen</a>
            </Button>
          </div>

          <ul className="mt-11 flex flex-wrap gap-x-7 gap-y-3 animate-in fade-in duration-1000">
            {badges.map((b) => (
              <li
                key={b}
                className="flex items-center gap-2 text-sm font-semibold text-ink-foreground/85"
              >
                <span className="flex size-5 items-center justify-center rounded-full bg-brand">
                  <Check className="size-3 text-brand-foreground" />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
