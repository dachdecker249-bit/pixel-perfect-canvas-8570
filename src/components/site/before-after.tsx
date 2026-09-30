import { useCallback, useEffect, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import vorher from "@/assets/vorher-dach.jpg";
import nachher from "@/assets/nachher-dach.jpg";

export function BeforeAfter() {
  const [value, setValue] = useState(50);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const dragging = useRef(false);

  const setFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setValue(Math.min(100, Math.max(0, pct)));
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!dragging.current) return;
      setFromClientX(e.clientX);
    };
    const onUp = () => {
      dragging.current = false;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [setFromClientX]);

  return (
    <section className="bg-background py-24 md:py-32">
      <div className="section-x mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Vorher / Nachher</p>
          <h2 className="mt-5 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-[1.05]">
            Der Unterschied nach der Sanierung
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Ziehen Sie den Regler, um Zustand vor und nach der Dachsanierung zu
            vergleichen.
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-12">
          <div
            ref={containerRef}
            onPointerDown={(e) => {
              dragging.current = true;
              setFromClientX(e.clientX);
            }}
            className="relative aspect-16/10 w-full touch-none select-none overflow-hidden rounded-sm shadow-[var(--shadow-card-hover)]"
          >
            {/* PLATZHALTERBILDER – durch echte Vorher-/Nachher-Fotos ersetzen */}
            <img
              src={nachher}
              alt="Dach nach der Sanierung"
              loading="lazy"
              className="absolute inset-0 size-full object-cover"
            />
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${value}%` }}
            >
              <img
                src={vorher}
                alt="Dach vor der Sanierung"
                loading="lazy"
                className="absolute inset-0 h-full object-cover"
                style={{ width: containerRef.current?.offsetWidth ?? "100%" }}
              />
              <span className="absolute left-4 top-4 bg-ink/85 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-ink-foreground">
                Vorher
              </span>
            </div>
            <span className="absolute right-4 top-4 bg-brand px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-brand-foreground">
              Nachher
            </span>

            <div
              className="pointer-events-none absolute inset-y-0 w-0.5 bg-brand-foreground"
              style={{ left: `${value}%` }}
            >
              <span className="absolute top-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand shadow-[var(--shadow-brand)]">
                <MoveHorizontal className="size-5 text-brand-foreground" />
              </span>
            </div>
          </div>

          <label className="mt-6 block">
            <span className="sr-only">Vergleich zwischen Vorher und Nachher</span>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(value)}
              onChange={(e) => setValue(Number(e.target.value))}
              aria-label="Vorher-Nachher-Vergleich"
              className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-border accent-[var(--brand)]"
            />
          </label>
        </Reveal>
      </div>
    </section>
  );
}
