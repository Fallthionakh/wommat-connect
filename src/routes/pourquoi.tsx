import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import { PainPointsSection } from "@/components/wommat/sections/PainPointsSection";
import { ComparisonSection } from "@/components/wommat/sections/ComparisonSection";
import { KeyNumbersSection } from "@/components/wommat/sections/KeyNumbersSection";

export const Route = createFileRoute("/pourquoi")({
  head: () => pageHead("Pourquoi WOMMAT — Un parcours de soins simplifié", "Découvrez les difficultés du parcours de soins et les bénéfices de WOMMAT au Sénégal.", "/pourquoi"),
  component: Page,
});

function Page() {
  return <><PainPointsSection /><ComparisonSection /><KeyNumbersSection /></>;
}
