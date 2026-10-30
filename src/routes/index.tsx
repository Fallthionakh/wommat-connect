import { createFileRoute } from "@tanstack/react-router";
import { HeroSection } from "@/components/wommat/sections/HeroSection";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/")({
  head: () => pageHead(
    "WOMMAT — La santé connectée au Sénégal",
    "WOMMAT simplifie votre parcours de soins : rendez-vous, résultats, pharmacies et échanges avec votre structure de santé.",
    "/",
  ),
  component: Index,
});

function Index() {
  return <HeroSection />;
}
