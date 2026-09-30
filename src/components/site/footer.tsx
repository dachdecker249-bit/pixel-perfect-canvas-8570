import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/site/logo";
import { company, navigation } from "@/config/site";

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="section-x mx-auto max-w-7xl py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo tone="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink-foreground/60">
              {company.claim} – zuverlässiges Dachdeckerhandwerk aus Meisterhand.
            </p>
            <div className="mt-6 flex gap-3">
              {company.social.instagram ? (
                <a
                  href={company.social.instagram}
                  aria-label="Instagram"
                  className="flex size-10 items-center justify-center rounded-sm border border-ink-foreground/20 transition-colors hover:border-brand hover:bg-brand"
                >
                  <Instagram className="size-4" />
                </a>
              ) : null}
              {company.social.facebook ? (
                <a
                  href={company.social.facebook}
                  aria-label="Facebook"
                  className="flex size-10 items-center justify-center rounded-sm border border-ink-foreground/20 transition-colors hover:border-brand hover:bg-brand"
                >
                  <Facebook className="size-4" />
                </a>
              ) : null}
            </div>
          </div>

          <nav aria-label="Footer-Navigation">
            <h3 className="text-[0.65rem] font-bold uppercase tracking-[0.22em] text-ink-foreground/50">
              Navigation
            </h3>
            <ul className="mt-5 space-y-2.5">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-ink-foreground/75 transition-colors hover:text-brand"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Rechtliches">
            <h3 className="text-[0.65rem] font-bold uppercase tracking-[0.22em] text-ink-foreground/50">
              Rechtliches
            </h3>
            <ul className="mt-5 space-y-2.5">
              <li>
                <Link
                  to="/impressum"
                  className="text-sm text-ink-foreground/75 transition-colors hover:text-brand"
                >
                  Impressum
                </Link>
              </li>
              <li>
                <Link
                  to="/datenschutz"
                  className="text-sm text-ink-foreground/75 transition-colors hover:text-brand"
                >
                  Datenschutz
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  className="text-sm text-ink-foreground/75 transition-colors hover:text-brand"
                >
                  Cookie-Einstellungen
                </button>
              </li>
            </ul>
          </nav>

          <div>
            <h3 className="text-[0.65rem] font-bold uppercase tracking-[0.22em] text-ink-foreground/50">
              Kontakt
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-ink-foreground/75">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 size-4 shrink-0 text-brand" />
                <a href={company.phoneHref} className="transition-colors hover:text-brand">
                  {company.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 size-4 shrink-0 text-brand" />
                <a href={company.emailHref} className="transition-colors hover:text-brand">
                  {company.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand" />
                <span>
                  {company.street}
                  <br />
                  {company.zipCity}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-ink-foreground/10 pt-7">
          <p className="text-xs text-ink-foreground/45">
            © 2026 {company.name}. Alle Rechte vorbehalten.
          </p>
        </div>
      </div>
    </footer>
  );
}
