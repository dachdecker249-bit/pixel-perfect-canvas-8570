import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { company } from "@/config/site";

const title = "Datenschutzerklärung | R&P Bedachungen";
const description =
  "Informationen zum Umgang mit personenbezogenen Daten auf der Website von R&P Bedachungen.";

export const Route = createFileRoute("/datenschutz")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Datenschutz,
});

function Datenschutz() {
  return (
    <main className="section-x mx-auto max-w-3xl py-24">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-brand"
      >
        <ArrowLeft className="size-4" /> Zurück zur Startseite
      </Link>

      <h1 className="mt-8 font-display text-4xl font-extrabold">Datenschutzerklärung</h1>

      {/* PLATZHALTER – bitte rechtlich prüfen und ergänzen lassen. */}
      <div className="mt-10 space-y-8 text-[0.95rem] leading-relaxed text-foreground/85">
        <section>
          <h2 className="font-display text-lg font-bold">1. Verantwortlicher</h2>
          <p className="mt-3">
            {company.name}, {company.street}, {company.zipCity}
            <br />
            E-Mail: {company.email} · Telefon: {company.phone}
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg font-bold">2. Kontaktformular</h2>
          <p className="mt-3">
            Wenn Sie uns über das Kontaktformular eine Anfrage senden, verarbeiten wir
            die angegebenen Daten ausschließlich zur Bearbeitung Ihrer Anfrage und für
            den Fall von Anschlussfragen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b bzw.
            lit. f DSGVO.
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg font-bold">3. Google Maps</h2>
          <p className="mt-3">
            Zur Darstellung unseres Standorts binden wir Google Maps ein. Dabei können
            Daten an Google übertragen werden. Details entnehmen Sie der
            Datenschutzerklärung von Google.
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg font-bold">4. Ihre Rechte</h2>
          <p className="mt-3">
            Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der
            Verarbeitung, Datenübertragbarkeit sowie Widerspruch. Zudem steht Ihnen ein
            Beschwerderecht bei einer Aufsichtsbehörde zu.
          </p>
        </section>
      </div>
    </main>
  );
}
