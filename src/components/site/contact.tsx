import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Clock, Mail, MapPin, Phone, Radius, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Reveal } from "@/components/site/reveal";
import { company, projectTypes } from "@/config/site";
import { cn } from "@/lib/utils";

const schema = z.object({
  firstName: z.string().trim().min(2, "Bitte Vornamen angeben"),
  lastName: z.string().trim().min(2, "Bitte Nachnamen angeben"),
  email: z.string().trim().email("Bitte gültige E-Mail-Adresse angeben"),
  phone: z.string().trim().min(6, "Bitte Telefonnummer angeben"),
  city: z.string().trim().min(2, "Bitte Adresse oder Ort angeben"),
  projectType: z.string().min(1, "Bitte Art des Projekts wählen"),
  message: z.string().trim().min(10, "Bitte kurz Ihr Anliegen beschreiben").max(2000),
  privacy: z.literal(true, { errorMap: () => ({ message: "Bitte Datenschutz akzeptieren" }) }),
});

type FormValues = z.infer<typeof schema>;

const contactDetails = [
  { icon: Phone, label: "Telefon", value: company.phone, href: company.phoneHref },
  { icon: Mail, label: "E-Mail", value: company.email, href: company.emailHref },
  { icon: MapPin, label: "Adresse", value: `${company.street}, ${company.zipCity}` },
  { icon: Clock, label: "Öffnungszeiten", value: company.openingHours },
  { icon: Radius, label: "Einsatzgebiet", value: company.serviceArea },
];

export function Contact() {
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { projectType: "" },
  });

  const onSubmit = async (_values: FormValues) => {
    // Die Anfrage wird aktuell nur validiert. Für echten E-Mail-Versand
    // kann später eine Server-Anbindung ergänzt werden.
    await new Promise((r) => setTimeout(r, 600));
    setSent(true);
  };

  const fieldClass = "mt-2";
  const errorClass = "mt-1.5 text-xs font-medium text-destructive";

  return (
    <section id="kontakt" className="bg-background py-24 md:py-32">
      <div className="section-x mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="eyebrow">Kontakt</p>
          <h2 className="mt-5 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-[1.05]">
            Wir freuen uns auf Ihr Projekt.
          </h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Schreiben Sie uns oder rufen Sie an – wir melden uns kurzfristig zurück.
          </p>

          {/* PLATZHALTER – Kontaktdaten in src/config/site.ts pflegen */}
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
        </Reveal>

        <Reveal delay={120}>
          <div className="border border-border bg-card p-7 shadow-[var(--shadow-card)] sm:p-9">
            {sent ? (
              <div className="flex min-h-100 flex-col items-center justify-center text-center animate-in fade-in zoom-in-95 duration-500">
                <CheckCircle2 className="size-14 text-brand" strokeWidth={1.3} />
                <h3 className="mt-6 font-display text-2xl font-bold">Vielen Dank!</h3>
                <p className="mt-3 max-w-sm leading-relaxed text-muted-foreground">
                  Vielen Dank für Ihre Anfrage. Wir melden uns schnellstmöglich bei Ihnen.
                </p>
                <Button variant="outlineInk" className="mt-8" onClick={() => setSent(false)}>
                  Neue Anfrage
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="firstName">Vorname</Label>
                    <Input id="firstName" className={fieldClass} {...register("firstName")} />
                    {errors.firstName && <p className={errorClass}>{errors.firstName.message}</p>}
                  </div>
                  <div>
                    <Label htmlFor="lastName">Nachname</Label>
                    <Input id="lastName" className={fieldClass} {...register("lastName")} />
                    {errors.lastName && <p className={errorClass}>{errors.lastName.message}</p>}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="email">E-Mail</Label>
                    <Input id="email" type="email" className={fieldClass} {...register("email")} />
                    {errors.email && <p className={errorClass}>{errors.email.message}</p>}
                  </div>
                  <div>
                    <Label htmlFor="phone">Telefon</Label>
                    <Input id="phone" type="tel" className={fieldClass} {...register("phone")} />
                    {errors.phone && <p className={errorClass}>{errors.phone.message}</p>}
                  </div>
                </div>

                <div>
                  <Label htmlFor="city">Adresse / Ort</Label>
                  <Input id="city" className={fieldClass} {...register("city")} />
                  {errors.city && <p className={errorClass}>{errors.city.message}</p>}
                </div>

                <div>
                  <Label htmlFor="projectType">Art des Projekts</Label>
                  <select
                    id="projectType"
                    {...register("projectType")}
                    className={cn(
                      fieldClass,
                      "h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                    )}
                  >
                    <option value="">Bitte wählen</option>
                    {projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.projectType && <p className={errorClass}>{errors.projectType.message}</p>}
                </div>

                <div>
                  <Label htmlFor="message">Nachricht</Label>
                  <Textarea id="message" rows={5} className={fieldClass} {...register("message")} />
                  {errors.message && <p className={errorClass}>{errors.message.message}</p>}
                </div>

                <div>
                  <Label htmlFor="photos">Fotos des Daches (optional)</Label>
                  <Input
                    id="photos"
                    type="file"
                    multiple
                    accept="image/*"
                    className={cn(fieldClass, "file:mr-3 file:text-xs file:font-semibold")}
                  />
                </div>

                <div className="flex items-start gap-3 pt-1">
                  <Checkbox
                    id="privacy"
                    checked={watch("privacy") === true}
                    onCheckedChange={(checked) => {
                      if (checked === true) {
                        setValue("privacy", true, { shouldValidate: true });
                      } else {
                        setValue("privacy", undefined as never, { shouldValidate: true });
                      }
                    }}
                  />
                  <Label htmlFor="privacy" className="text-sm font-normal leading-snug">
                    Ich akzeptiere die{" "}
                    <a href="/datenschutz" className="font-semibold text-brand underline-offset-4 hover:underline">
                      Datenschutzerklärung
                    </a>
                    .
                  </Label>
                </div>
                {errors.privacy && <p className={errorClass}>{errors.privacy.message}</p>}

                <Button
                  type="submit"
                  variant="brand"
                  size="xl"
                  disabled={isSubmitting}
                  className="w-full"
                >
                  {isSubmitting ? "Wird gesendet …" : "Anfrage senden"}
                  <Send className="size-4" />
                </Button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
