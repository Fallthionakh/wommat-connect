import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import { ContactSection } from "@/components/wommat/sections/ContactSection";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact — Parlons de votre projet santé avec WOMMAT", "Contactez l’équipe WOMMAT à Thiès pour votre projet santé, une démonstration ou l’enrôlement de votre structure.", "/contact"),
  component: Page,
});

function Page() {
  return <><ContactSection /></>;
}
