import { useCallback, useEffect, useState } from "react";
import { Plus, X, ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { cn } from "@/lib/utils";
import sanierung from "@/assets/nachher-dach.jpg";
import steildach from "@/assets/projekt-steildach.jpg";
import flachdach from "@/assets/projekt-flachdach.jpg";
import dachfenster from "@/assets/projekt-dachfenster.jpg";
import neubau from "@/assets/projekt-neubau.jpg";

/**
 * PLATZHALTERBILDER – bitte später durch echte Projektfotos ersetzen.
 * Einfach `image` austauschen und Titel/Text anpassen.
 */
const projects = [
  {
    image: sanierung,
    title: "Dachsanierung",
    text: "Komplette Neueindeckung eines Einfamilienhauses inklusive neuer Entwässerung.",
    span: "lg:col-span-2 lg:row-span-2",
  },
  {
    image: steildach,
    title: "Steildach",
    text: "Eindeckung mit anthrazitfarbenen Ziegeln und sauberen Ortgangdetails.",
    span: "",
  },
  {
    image: flachdach,
    title: "Flachdach",
    text: "Dauerhaft dichte Abdichtung mit Attikaanschluss und Kiesstreifen.",
    span: "",
  },
  {
    image: dachfenster,
    title: "Dachfenster",
    text: "Nachträglicher Einbau mit fachgerechten Eindeckrahmen und Anschlüssen.",
    span: "",
  },
  {
    image: neubau,
    title: "Neubau",
    text: "Dachkonstruktion, Unterdeckbahn und Lattung für einen Neubau.",
    span: "",
  },
] as const;

export function Projects() {
  const [index, setIndex] = useState<number | null>(null);

  const close = useCallback(() => setIndex(null), []);
  const next = useCallback(
    () => setIndex((i) => (i === null ? i : (i + 1) % projects.length)),
    [],
  );
  const prev = useCallback(
    () => setIndex((i) => (i === null ? i : (i - 1 + projects.length) % projects.length)),
    [],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, close, next, prev]);

  const active = index === null ? null : projects[index];

  return (
    <section id="projekte" className="bg-background py-24 md:py-32">
      <div className="section-x mx-auto max-w-7xl">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Referenzen</p>
          <h2 className="mt-5 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-[1.05]">
            Unsere Projekte
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Ein Auszug aus Arbeiten rund um Steildach, Flachdach und Sanierung.
          </p>
        </Reveal>

        <div className="mt-14 grid auto-rows-[15rem] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={(i % 4) * 80} className={cn("h-full", project.span)}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                className="group relative size-full overflow-hidden rounded-sm text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
              >
                <img
                  src={project.image}
                  alt={`${project.title} – Projektbeispiel`}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full bg-brand opacity-0 transition-all duration-300 group-hover:opacity-100">
                  <Plus className="size-4 text-brand-foreground" />
                </span>
                <span className="absolute inset-x-0 bottom-0 p-5">
                  <span className="block font-display text-lg font-bold text-ink-foreground">
                    {project.title}
                  </span>
                  <span className="mt-1 block max-w-md text-xs leading-relaxed text-ink-foreground/70">
                    {project.text}
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          className="fixed inset-0 z-100 flex items-center justify-center bg-ink/95 p-4 animate-in fade-in duration-200"
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            aria-label="Schließen"
            className="absolute right-5 top-5 flex size-11 items-center justify-center rounded-full border border-ink-foreground/25 text-ink-foreground transition-colors hover:bg-ink-foreground/10"
          >
            <X className="size-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Vorheriges Projekt"
            className="absolute left-3 flex size-11 items-center justify-center rounded-full border border-ink-foreground/25 text-ink-foreground transition-colors hover:bg-ink-foreground/10 md:left-8"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Nächstes Projekt"
            className="absolute right-3 flex size-11 items-center justify-center rounded-full border border-ink-foreground/25 text-ink-foreground transition-colors hover:bg-ink-foreground/10 md:right-8"
          >
            <ChevronRight className="size-5" />
          </button>

          <figure
            className="max-h-[85svh] w-full max-w-4xl animate-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={active.image}
              alt={`${active.title} – Projektbeispiel`}
              className="max-h-[70svh] w-full rounded-sm object-contain"
            />
            <figcaption className="mt-5 text-center">
              <span className="font-display text-xl font-bold text-ink-foreground">
                {active.title}
              </span>
              <span className="mt-1.5 block text-sm text-ink-foreground/65">{active.text}</span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
