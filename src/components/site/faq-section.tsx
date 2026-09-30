import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/site/reveal";
import { faq } from "@/config/site";

export function FaqSection() {
  return (
    <section id="faq" className="bg-background py-24 md:py-32">
      <div className="section-x mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">FAQ</p>
          <h2 className="mt-5 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-[1.05]">
            Häufige Fragen
          </h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Ihre Frage ist nicht dabei? Schreiben Sie uns – wir antworten persönlich.
          </p>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-7">
          <Accordion type="single" collapsible className="w-full">
            {faq.map((item, i) => (
              <AccordionItem key={item.q} value={`item-${i}`} className="border-border">
                <AccordionTrigger className="py-5 text-left font-display text-base font-bold hover:no-underline data-[state=open]:text-brand">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 pr-6 text-[0.95rem] leading-relaxed text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
