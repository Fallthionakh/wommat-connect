import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/wommat/Header";
import { Footer } from "@/components/wommat/Footer";
import { HeroSection } from "@/components/wommat/sections/HeroSection";
import { PainPointsSection } from "@/components/wommat/sections/PainPointsSection";
import { SolutionFlowSection } from "@/components/wommat/sections/SolutionFlowSection";
import { FeaturesGrid } from "@/components/wommat/sections/FeaturesGrid";
import { SearchStructureFlow } from "@/components/wommat/sections/SearchStructureFlow";
import { UsersSegmentsSection } from "@/components/wommat/sections/UsersSegmentsSection";
import { KeyNumbersSection } from "@/components/wommat/sections/KeyNumbersSection";
import { AppDemoSection } from "@/components/wommat/sections/AppDemoSection";
import { ComparisonSection } from "@/components/wommat/sections/ComparisonSection";
import { VisionSection } from "@/components/wommat/sections/VisionSection";
import { PartnersCarousel } from "@/components/wommat/sections/PartnersCarousel";
import { FaqSection } from "@/components/wommat/sections/FaqSection";
import { ContactSection } from "@/components/wommat/sections/ContactSection";
import { DownloadCTA } from "@/components/wommat/sections/DownloadCTA";
import { FAQ } from "@/content/wommat";

const DESC =
  "WOMMAT — Plateforme sénégalaise de santé numérique. Prenez rendez-vous, recevez vos résultats, trouvez une pharmacie de garde et échangez avec votre structure de santé depuis votre téléphone.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "WOMMAT — La santé connectée qui simplifie votre parcours de soins" },
      { name: "description", content: DESC },
      { property: "og:title", content: "WOMMAT — Santé connectée au Sénégal" },
      { property: "og:description", content: DESC },
      { property: "og:url", content: "/" },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "WOMMAT — Santé connectée au Sénégal" },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <PainPointsSection />
        <SolutionFlowSection />
        <FeaturesGrid />
        <SearchStructureFlow />
        <UsersSegmentsSection />
        <KeyNumbersSection />
        <AppDemoSection />
        <ComparisonSection />
        <VisionSection />
        <PartnersCarousel />
        <FaqSection />
        <ContactSection />
        <DownloadCTA />
      </main>
      <Footer />
    </div>
  );
}
