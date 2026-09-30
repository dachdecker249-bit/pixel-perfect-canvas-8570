import { Quote } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { testimonials } from "@/config/site";

export function Testimonials() {
  return (
    <section className="bg-surface py-24 md:py-32">
      <div className="section-x mx-auto max-w-7xl">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Bewertungen</p>
          <h2 className="mt-5 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-[1.05]">
            Was unsere Kunden sagen
          </h2>
        </Reveal>

        {/* PLATZHALTER – echte Bewertungen in src/config/site.ts eintragen */}
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, i) => (
            <Reveal key={i} delay={(i % 3) * 90} className="h-full">
              <figure className="flex h-full flex-col border border-border bg-card p-8 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]">
                <Quote className="size-7 text-brand" strokeWidth={1.5} />
                <blockquote className="mt-5 flex-1 text-base leading-relaxed text-foreground/80">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-6 text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  {item.author}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
