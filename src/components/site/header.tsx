import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/site/logo";
import { company, navigation } from "@/config/site";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border bg-background/85 backdrop-blur-md shadow-[var(--shadow-card)]"
          : "border-b border-transparent bg-background/40 backdrop-blur-sm",
      )}
    >
      <div className="section-x mx-auto flex h-20 max-w-7xl items-center justify-between gap-6">
        <a href="#start" className="shrink-0" aria-label={`${company.name} – Startseite`}>
          <Logo />
        </a>

        <nav aria-label="Hauptnavigation" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative inline-block px-3 py-2 text-sm font-semibold text-foreground/80 transition-colors hover:text-foreground after:absolute after:bottom-1 after:left-3 after:h-[2px] after:w-0 after:bg-brand after:transition-all after:duration-300 hover:after:w-[calc(100%-1.5rem)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={company.phoneHref}
            className="inline-flex items-center gap-2 text-sm font-semibold text-foreground/75 transition-colors hover:text-brand"
          >
            <Phone className="size-4" />
            {company.phone}
          </a>
          <Button variant="brand" size="lg" asChild>
            <a href="#kontakt">Kostenlose Anfrage</a>
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Menü schließen" : "Menü öffnen"}
          className="inline-flex size-11 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-accent lg:hidden"
        >
          {open ? <Menu className="size-5 opacity-0 absolute" /> : null}
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobiles Menü */}
      <div
        id="mobile-menu"
        className={cn(
          "overflow-hidden border-t border-border bg-background transition-[max-height,opacity] duration-400 lg:hidden",
          open ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <nav aria-label="Mobile Navigation" className="section-x py-5">
          <ul className="flex flex-col">
            {navigation.map((item, i) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  style={{ transitionDelay: `${i * 30}ms` }}
                  className="block border-b border-border py-3.5 font-display text-lg font-semibold text-foreground transition-colors hover:text-brand"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <Button variant="brand" size="xl" className="mt-5 w-full" asChild>
            <a href="#kontakt" onClick={() => setOpen(false)}>
              Anfrage stellen
            </a>
          </Button>
          <a
            href={company.phoneHref}
            className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-muted-foreground"
          >
            <Phone className="size-4" /> {company.phone}
          </a>
        </nav>
      </div>
    </header>
  );
}
