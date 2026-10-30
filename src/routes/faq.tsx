import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import { FaqSection } from "@/components/wommat/sections/FaqSection";

export const Route = createFileRoute("/faq")({
  head: () => pageHead("Questions fréquentes — WOMMAT", "Les réponses à vos questions sur les rendez-vous, les résultats, les pharmacies et WOMMAT.", "/faq"),
  component: Page,
});

function Page() {
  return <><FaqSection /></>;
}
