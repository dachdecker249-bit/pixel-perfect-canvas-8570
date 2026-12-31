import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/reveal";
import { company } from "@/config/site";

const contactDetails = [
  { icon: Phone, label: "Telefon", value: company.phone, href: company.phoneHref },
  { icon: Mail, label: "E-Mail", value: company.email, href: company.emailHref },
  {
    icon: MapPin,
    label: "Standort",
    value: [company.street, company.zipCity].filter(Boolean).join(", "),
  },
  { icon: Clock, label: "Öffnungszeiten", value: company.openingHours },
];

export function Contact() {
  return (
    <section id="kontakt" className="bg-background py-24 md:py-32">
      <div className="section-x mx-auto max-w-3xl">
        <Reveal>
          <p className="eyebrow">Kontakt</p>
          <h2 className="mt-5 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-[1.05]">
            Wir freuen uns auf Ihr Projekt.
          </h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Rufen Sie uns an oder schreiben Sie uns – wir melden uns kurzfristig zurück.
          </p>

          <dl className="mt-10 space-y-6">
            {contactDetails.map((item) => (
              <div key={item.label} className="flex items-start gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-ink">
                  <item.icon className="size-4.5 text-ink-foreground" strokeWidth={1.6} />
                </span>
                <div>
                  <dt className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                    {item.label}
                  </dt>
                  <dd className="mt-1 font-semibold text-foreground">
                    {item.href ? (
                      <a href={item.href} className="transition-colors hover:text-brand">
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button variant="brand" size="xl" asChild>
              <a href={company.phoneHref}>Jetzt anrufen</a>
            </Button>
            <Button variant="outlineInk" size="xl" asChild>
              <a href={company.emailHref}>E-Mail schreiben</a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
