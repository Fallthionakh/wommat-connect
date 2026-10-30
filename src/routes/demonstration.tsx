import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import { AppDemoSection } from "@/components/wommat/sections/AppDemoSection";
import { SearchStructureFlow } from "@/components/wommat/sections/SearchStructureFlow";

export const Route = createFileRoute("/demonstration")({
  head: () => pageHead("Démonstration de l’application WOMMAT", "Découvrez les écrans WOMMAT et la recherche d’une structure de santé pour échanger directement.", "/demonstration"),
  component: Page,
});

function Page() {
  return <><AppDemoSection /><SearchStructureFlow /></>;
}
