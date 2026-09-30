import { Reveal } from "@/components/site/reveal";
import { company, maps } from "@/config/site";

export function MapSection() {
  return (
    <section className="bg-surface py-24 md:py-28">
      <div className="section-x mx-auto max-w-7xl">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Standort</p>
          <h2 className="mt-5 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-[1.05]">
            Unser Standort
          </h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            {company.street}, {company.zipCity} · Einsatzgebiet: {company.serviceArea}
          </p>
        </Reveal>

        {/* Adresse wird zentral in src/config/site.ts (maps.query) gepflegt. */}
        <Reveal delay={120} className="mt-10">
          <div className="aspect-21/9 w-full overflow-hidden rounded-sm border border-border bg-muted">
            <iframe
              title="Karte mit unserem Standort"
              src={maps.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="size-full grayscale-[0.4]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
