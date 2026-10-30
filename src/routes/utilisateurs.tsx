import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import { UsersSegmentsSection } from "@/components/wommat/sections/UsersSegmentsSection";

export const Route = createFileRoute("/utilisateurs")({
  head: () => pageHead("WOMMAT pour les patients et professionnels", "Découvrez WOMMAT pour les patients, structures, pharmacies et professionnels de santé.", "/utilisateurs"),
  component: Page,
});

function Page() {
  return <><UsersSegmentsSection /></>;
}
