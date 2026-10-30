import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import { PartnersCarousel } from "@/components/wommat/sections/PartnersCarousel";

export const Route = createFileRoute("/partenaires")({
  head: () => pageHead("Les partenaires de santé WOMMAT", "Découvrez les hôpitaux, cliniques, laboratoires, pharmacies et instituts du réseau WOMMAT.", "/partenaires"),
  component: Page,
});

function Page() {
  return <><PartnersCarousel /></>;
}
