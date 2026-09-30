import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { TrustBar } from "@/components/site/trust-bar";
import { Services } from "@/components/site/services";
import { WhyUs } from "@/components/site/why-us";
import { About } from "@/components/site/about";
import { Projects } from "@/components/site/projects";
import { Process } from "@/components/site/process";
import { BeforeAfter } from "@/components/site/before-after";
import { Testimonials } from "@/components/site/testimonials";
import { FaqSection } from "@/components/site/faq-section";
import { CtaBand } from "@/components/site/cta-band";
import { Contact } from "@/components/site/contact";
import { MapSection } from "@/components/site/map-section";
import { Footer } from "@/components/site/footer";
import { company, faq } from "@/config/site";

const title = "R&P Bedachungen – Dachdecker Meisterbetrieb | Dach. Qualität. Vertrauen.";
const description =
  "R&P Bedachungen: Dachdecker-Meisterbetrieb für Dachneubau, Dachsanierung, Flachdach, Steildach, Dachfenster und Dämmung. Jetzt kostenlose Anfrage stellen.";

/** Schema.org – LocalBusiness / RoofingContractor (Local SEO vorbereitet) */
const structuredData = {
  "@context": "https://schema.org",
  "@type": "RoofingContractor",
  name: company.name,
  description,
  telephone: company.phone,
  email: company.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.street,
    addressLocality: company.zipCity,
    addressCountry: "DE",
  },
  areaServed: company.serviceArea,
  openingHours: company.openingHours,
  slogan: company.claim,
};

const faqData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      {
        name: "keywords",
        content:
          "Dachdecker, Bedachungen, Dachsanierung, Flachdach, Steildach, Dachfenster, Dachdämmung, Meisterbetrieb",
      },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "de_DE" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(structuredData) },
      { type: "application/ld+json", children: JSON.stringify(faqData) },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <WhyUs />
        <About />
        <Projects />
        <Process />
        <BeforeAfter />
        <Testimonials />
        <FaqSection />
        <CtaBand />
        <Contact />
        <MapSection />
      </main>
      <Footer />
    </div>
  );
}
