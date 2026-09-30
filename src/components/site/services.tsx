import {
  ArrowUpRight,
  Droplets,
  Factory,
  Hammer,
  Home,
  PanelTop,
  ShieldCheck,
  Square,
  ThermometerSun,
  Triangle,
  Waves,
  Wrench,
} from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { services } from "@/config/site";

const icons = {
  Home,
  Hammer,
  Wrench,
  Square,
  Triangle,
  PanelTop,
  ThermometerSun,
  Droplets,
  Waves,
  Factory,
  ShieldCheck,
} as const;

export function Services() {
  return (
    <section id="leistungen" className="bg-surface py-24 md:py-32">
      <div className="section-x mx-auto max-w-7xl">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Leistungen</p>
          <h2 className="mt-5 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-[1.05]">
            Unsere Leistungen
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Von der ersten Beratung bis zur fachgerechten Umsetzung – wir kümmern uns
            um Ihr Dach.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-lg bg-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = icons[service.icon as keyof typeof icons] ?? Home;
            return (
              <Reveal key={service.title} delay={(i % 3) * 90}>
                <a
                  href="#kontakt"
                  className="group relative flex h-full flex-col bg-card p-8 transition-colors duration-300 hover:bg-background"
                >
                  <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-brand transition-transform duration-400 group-hover:scale-x-100" />
                  <Icon
                    className="size-8 text-ink transition-colors duration-300 group-hover:text-brand"
                    strokeWidth={1.4}
                  />
                  <h3 className="mt-6 font-display text-xl font-bold">{service.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {service.text}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-brand">
                    Mehr erfahren
                    <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
