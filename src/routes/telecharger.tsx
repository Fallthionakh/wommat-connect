import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "@/lib/page-head";
import { DownloadCTA } from "@/components/wommat/sections/DownloadCTA";

export const Route = createFileRoute("/telecharger")({
  head: () => pageHead("Télécharger l’application WOMMAT", "Retrouvez l’application mobile WOMMAT sur Google Play et l’App Store.", "/telecharger"),
  component: Page,
});

function Page() {
  return <><DownloadCTA /></>;
}
