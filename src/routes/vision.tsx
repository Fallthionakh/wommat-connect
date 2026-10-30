import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import { VisionSection } from "@/components/wommat/sections/VisionSection";

export const Route = createFileRoute("/vision")({
  head: () => pageHead("Notre vision — WOMMAT et l’accès aux soins", "La vision de WOMMAT pour démocratiser l’accès aux soins au Sénégal et en Afrique.", "/vision"),
  component: Page,
});

function Page() {
  return <><VisionSection /></>;
}
