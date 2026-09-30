import { Award, Hammer, MessageSquare, Sparkles } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { trustItems } from "@/config/site";

const icons = { Award, Hammer, MessageSquare, Sparkles } as const;

export function TrustBar() {
  return (
    <section aria-label="Vertrauen" className="border-b border-border bg-background">
      <div className="section-x mx-auto max-w-7xl">
        <ul className="grid divide-y divide-border sm:grid-cols-2 sm:divide-x lg:grid-cols-4">
          {trustItems.map((item, i) => {
            const Icon = icons[item.icon as keyof typeof icons] ?? Award;
            return (
              <Reveal as="li" key={item.label} delay={i * 80}>
                <div className="flex items-center gap-3.5 px-1 py-7 sm:px-6">
                  <Icon className="size-6 shrink-0 text-brand" strokeWidth={1.6} />
                  <span className="text-sm font-semibold uppercase tracking-[0.08em] text-foreground">
                    {item.label}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
