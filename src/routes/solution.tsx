import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import { SolutionFlowSection } from "@/components/wommat/sections/SolutionFlowSection";

export const Route = createFileRoute("/solution")({
  head: () => pageHead("WOMMAT pour les organisations de santé", "Gestion des flux, maîtrise du temps et communication avec les patients pour les structures de santé.", "/solution"),
  component: Page,
});

function Page() {
  return <><SolutionFlowSection /></>;
}
