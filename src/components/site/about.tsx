import { Reveal } from "@/components/site/reveal";
import { company } from "@/config/site";

export function About() {
  const facts = [
    { label: "Geschäftsführer / Inhaber", value: company.owner },
    { label: "Standort", value: company.location },
    { label: "Gründungsjahr", value: company.foundedYear },
    { label: "Qualifikation", value: company.qualification },
  ];

  return (
    <section id="ueber-uns" className="bg-surface py-24 md:py-32">
      <div className="section-x mx-auto grid max-w-7xl gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">Über uns</p>
          <h2 className="mt-5 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-[1.05]">
            Handwerk mit Anspruch.
          </h2>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-7">
          <p className="text-lg leading-relaxed text-foreground/85">
            R&amp;P Bedachungen steht für zuverlässiges Dachdeckerhandwerk, persönliche
            Beratung und Lösungen, die langfristig überzeugen.
          </p>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Jedes Dach ist anders – deshalb beginnt unsere Arbeit mit Zuhören. Wir
            prüfen den Bestand, erklären Möglichkeiten verständlich und setzen um, was
            wirklich sinnvoll ist. Sauber, termintreu und mit Materialien, die halten.
          </p>

          {/* PLATZHALTER – echte Firmendaten in src/config/site.ts eintragen */}
          <dl className="mt-10 grid gap-px overflow-hidden rounded-sm bg-border sm:grid-cols-2">
            {facts.map((fact) => (
              <div key={fact.label} className="bg-card px-6 py-5">
                <dt className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 font-display text-base font-semibold">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
