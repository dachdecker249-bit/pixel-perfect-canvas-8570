import { cn } from "@/lib/utils";

/**
 * Platzhalter-Wortmarke im Stil der CI (Schwarz / Weiß / Rot) mit Dachsymbol.
 * Sobald die Original-Logodatei vorliegt, hier durch <img src={logo} /> ersetzen.
 */
export function Logo({
  className,
  tone = "dark",
}: {
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 40 32"
        aria-hidden="true"
        className="h-8 w-10 shrink-0"
        fill="none"
      >
        <path
          d="M20 2 38 15.5h-5.4L20 6.2 7.4 15.5H2L20 2Z"
          className="fill-brand"
        />
        <path
          d="M20 12.5 31 21v9H23v-6.5h-6V30H9v-9l11-8.5Z"
          className={tone === "light" ? "fill-white" : "fill-ink"}
        />
      </svg>
      <span className="leading-none">
        <span
          className={cn(
            "block font-display text-lg font-extrabold tracking-tight",
            tone === "light" ? "text-ink-foreground" : "text-ink",
          )}
        >
          R<span className="text-brand">&amp;</span>P Bedachungen
        </span>
        <span
          className={cn(
            "mt-0.5 block text-[0.62rem] font-semibold uppercase tracking-[0.3em]",
            tone === "light" ? "text-ink-foreground/60" : "text-muted-foreground",
          )}
        >
          Meisterbetrieb
        </span>
      </span>
    </span>
  );
}
