/**
 * ZENTRALE KONFIGURATION – R&P Bedachungen
 * -----------------------------------------------------------------
 * Hier werden ALLE Firmendaten, Texte, Leistungen, Projekte und FAQ
 * gepflegt. Echte Daten einfach hier eintragen –
 * die Website übernimmt sie automatisch.
 *
 * Alle Werte in [eckigen Klammern] sind Platzhalter.
 */

export const company = {
  name: "R&P Bedachungen",
  claimShort: "Meisterbetrieb",
  claim: "Dach. Qualität. Vertrauen.",

  // --- Kontaktdaten ---
  phone: "0208-20771172",
  phoneHref: "tel:+4920820771172",
  email: "info@rp-bedachung.de",
  emailHref: "mailto:info@rp-bedachung.de",
  street: "Grafenberger Allee 78-80",
  zipCity: "40237 Düsseldorf",
  openingHours: "[Mo–Fr 07:00–17:00 Uhr]",

  // --- Unternehmensangaben (PLATZHALTER) ---
  owner: "[Inhaber / Geschäftsführer]",
  foundedYear: "[Gründungsjahr]",
  location: "[Standort]",
  qualification: "[Dachdeckermeister – Meisterbrief Nr. …]",

  // --- Social Media (leer lassen = wird ausgeblendet) ---
  social: {
    instagram: "",
    facebook: "",
  },
} as const;

/** Angaben aus dem gelieferten Impressum. */
export const legal = {
  name: "R&P Bedachung / Vital Experten GmbH",
  register: "HRB98866",
  registerCourt: "Amtsgericht Düsseldorf",
  vatId: "DE359704075",
} as const;

/** Verantwortliche Stelle aus der gelieferten Datenschutzerklärung. */
export const privacyController = {
  name: "Vital Experten GmbH",
  phone: "0211 75994225",
  email: "info@vital-experten.de",
} as const;

/**
 * Google Maps: Adresse hier ändern – die Karte folgt automatisch.
 * Optional kann ein eigener Embed-Link gesetzt werden.
 */
export const maps = {
  query: "Grafenberger Allee 78-80, 40237 Düsseldorf",
  get embedUrl() {
    return `https://www.google.com/maps?q=${encodeURIComponent(
      this.query,
    )}&output=embed`;
  },
};

export const navigation = [
  { label: "Startseite", href: "#start" },
  { label: "Leistungen", href: "#leistungen" },
  { label: "Über uns", href: "#ueber-uns" },
  { label: "Projekte", href: "#projekte" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontakt", href: "#kontakt" },
] as const;

/** Leistungen – nicht passende Einträge einfach löschen. */
export const services = [
  {
    icon: "Home",
    title: "Dachneubau",
    text: "Komplette Dachkonstruktionen für Neubauten – fachgerecht geplant und sauber ausgeführt.",
  },
  {
    icon: "Hammer",
    title: "Dachsanierung",
    text: "Alte Dächer energetisch und optisch auf den heutigen Stand bringen.",
  },
  {
    icon: "Wrench",
    title: "Dachreparaturen",
    text: "Schnelle Hilfe bei Sturmschäden, undichten Stellen und defekten Ziegeln.",
  },
  {
    icon: "Square",
    title: "Flachdach",
    text: "Dauerhaft dichte Flachdächer mit hochwertigen Abdichtungssystemen.",
  },
  {
    icon: "Triangle",
    title: "Steildach",
    text: "Eindeckung mit Ziegel, Beton oder Schiefer – präzise und langlebig.",
  },
  {
    icon: "PanelTop",
    title: "Dachfenster",
    text: "Mehr Licht im Dachgeschoss – fachgerechter Einbau inklusive Anschlüsse.",
  },
  {
    icon: "ThermometerSun",
    title: "Dämmung & energetische Sanierung",
    text: "Wärmeverluste reduzieren und Energiekosten spürbar senken.",
  },
  {
    icon: "Droplets",
    title: "Abdichtungen",
    text: "Zuverlässiger Schutz gegen Feuchtigkeit an Dach, Balkon und Terrasse.",
  },
  {
    icon: "Waves",
    title: "Dachentwässerung",
    text: "Rinnen, Fallrohre und Anschlüsse – sauber verarbeitet und wartungsarm.",
  },
  {
    icon: "Factory",
    title: "Schornsteinarbeiten",
    text: "Einfassungen, Verkleidungen und Instandsetzung rund um den Schornstein.",
  },
  {
    icon: "ShieldCheck",
    title: "Wartung & Instandhaltung",
    text: "Regelmäßige Kontrolle, damit kleine Schäden klein bleiben.",
  },
] as const;

export const trustItems = [
  { icon: "Award", label: "Meisterbetrieb" },
  { icon: "Hammer", label: "Qualität aus Meisterhand" },
  { icon: "MessageSquare", label: "Persönliche Beratung" },
  { icon: "Sparkles", label: "Saubere & fachgerechte Arbeit" },
] as const;

export const whyUs = [
  "Meisterqualität bei jedem Detail",
  "Persönliche Betreuung von Anfang bis Abnahme",
  "Transparente Kommunikation ohne Überraschungen",
  "Hochwertige, langlebige Materialien",
  "Saubere Arbeitsweise auf und um die Baustelle",
  "Zuverlässige Terminabstimmung",
  "Nachhaltige Lösungen mit Blick auf Energie",
] as const;

export const processSteps = [
  {
    number: "01",
    title: "Persönliche Beratung",
    text: "Wir hören zu und klären gemeinsam, was Ihr Dach wirklich braucht.",
  },
  {
    number: "02",
    title: "Besichtigung & Planung",
    text: "Vor Ort prüfen wir Zustand, Aufbau und Möglichkeiten im Detail.",
  },
  {
    number: "03",
    title: "Transparentes Angebot",
    text: "Alle Leistungen und Kosten nachvollziehbar aufgeschlüsselt.",
  },
  {
    number: "04",
    title: "Professionelle Umsetzung",
    text: "Termintreue Ausführung durch unser Team – sauber und fachgerecht.",
  },
] as const;

export const faq = [
  {
    q: "Welche Arbeiten übernimmt R&P Bedachungen?",
    a: "Wir übernehmen alle klassischen Dachdeckerarbeiten: Neubau, Sanierung, Reparaturen, Flach- und Steildach, Dachfenster, Dämmung, Abdichtungen, Entwässerung sowie Wartung.",
  },
  {
    q: "Wie läuft eine Dachsanierung ab?",
    a: "Nach der Beratung folgt eine Besichtigung vor Ort. Danach erhalten Sie ein transparentes Angebot. Bei Beauftragung stimmen wir den Termin ab, richten die Baustelle ein und führen die Arbeiten in klar geplanten Abschnitten aus.",
  },
  {
    q: "Kann ich ein unverbindliches Angebot erhalten?",
    a: "Ja. Eine erste Einschätzung und das schriftliche Angebot sind für Sie unverbindlich und kostenfrei.",
  },
  {
    q: "Wie lange dauert eine Dachsanierung?",
    a: "Das hängt von Größe, Aufbau und Witterung ab. Bei einem üblichen Einfamilienhaus bewegt sich die Ausführung meist im Bereich weniger Wochen. Einen konkreten Zeitrahmen nennen wir nach der Besichtigung.",
  },
  {
    q: "Welche Möglichkeiten zur Dämmung gibt es?",
    a: "Je nach Dachaufbau kommen Aufsparren-, Zwischensparren- oder Untersparrendämmung infrage – auch in Kombination. Wir beraten Sie zur sinnvollsten Variante für Ihr Gebäude.",
  },
  {
    q: "Übernimmt R&P auch Reparaturen?",
    a: "Ja, auch kleinere Reparaturen und Schadensbehebungen nach Sturm oder Undichtigkeiten gehören zu unserem Leistungsumfang.",
  },
  {
    q: "Wie kann ich einen Beratungstermin vereinbaren?",
    a: "Am einfachsten über das Kontaktformular auf dieser Seite oder telefonisch. Wir melden uns kurzfristig bei Ihnen zurück.",
  },
] as const;

export const projectTypes = [
  "Dachsanierung",
  "Dachneubau",
  "Dachreparatur",
  "Flachdach",
  "Steildach",
  "Dachfenster",
  "Dämmung",
  "Sonstiges",
] as const;
