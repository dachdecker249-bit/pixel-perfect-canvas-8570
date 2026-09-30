import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { company } from "@/config/site";

const title = "Impressum | R&P Bedachungen";
const description = "Impressum und Anbieterkennzeichnung von R&P Bedachungen, Dachdecker-Meisterbetrieb.";

export const Route = createFileRoute("/impressum")({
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
  component: Impressum,
});

function Impressum() {
  return (
    <main className="section-x mx-auto max-w-3xl py-24">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-brand"
      >
        <ArrowLeft className="size-4" /> Zurück zur Startseite
      </Link>

      <h1 className="mt-8 font-display text-4xl font-extrabold">Impressum</h1>

      {/* PLATZHALTER – bitte durch rechtsverbindliche Angaben ersetzen. */}
      <div className="mt-10 space-y-8 text-[0.95rem] leading-relaxed text-foreground/85">
        <section>
          <h2 className="font-display text-lg font-bold">Angaben gemäß § 5 DDG</h2>
          <p className="mt-3">
            {company.name}
            <br />
            {company.street}
            <br />
            {company.zipCity}
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg font-bold">Vertreten durch</h2>
          <p className="mt-3">{company.owner}</p>
        </section>
        <section>
          <h2 className="font-display text-lg font-bold">Kontakt</h2>
          <p className="mt-3">
            Telefon: {company.phone}
            <br />
            E-Mail: {company.email}
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg font-bold">Berufsrechtliche Angaben</h2>
          <p className="mt-3">
            Berufsbezeichnung: Dachdeckermeister (verliehen in Deutschland)
            <br />
            Qualifikation: {company.qualification}
            <br />
            Zuständige Handwerkskammer: [Handwerkskammer eintragen]
            <br />
            Umsatzsteuer-Identifikationsnummer: [USt-IdNr. eintragen]
          </p>
        </section>
        <section>
          <h2 className="font-display text-lg font-bold">Streitschlichtung</h2>
          <p className="mt-3">
            Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor
            einer Verbraucherschlichtungsstelle teilzunehmen.
          </p>
        </section>
      </div>
    </main>
  );
}
