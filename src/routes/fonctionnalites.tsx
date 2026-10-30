import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import { FeaturesGrid } from "@/components/wommat/sections/FeaturesGrid";

export const Route = createFileRoute("/fonctionnalites")({
  head: () => pageHead("Fonctionnalités de l’application WOMMAT", "Rendez-vous, résultats, pharmacies, paiement et communication réunis dans WOMMAT.", "/fonctionnalites"),
  component: Page,
});

function Page() {
  return <><FeaturesGrid /></>;
}
