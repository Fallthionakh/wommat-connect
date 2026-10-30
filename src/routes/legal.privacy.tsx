import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/legal/privacy")({
  head: () => ({
    meta: [
      { title: "Politique de confidentialité — WOMMAT" },
      { name: "description", content: "Politique de confidentialité de WOMMAT." },
      { property: "og:title", content: "Politique de confidentialité — WOMMAT" },
      { property: "og:description", content: "Politique de confidentialité de WOMMAT." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/legal/privacy" },
    ],
    links: [{ rel: "canonical", href: "/legal/privacy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="container-prose flex-1 py-12">
        <Link to="/" className="text-sm text-brand hover:underline">← Accueil</Link>
        <h1 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">Politique de confidentialité</h1>
        <div className="prose prose-sm mt-6 max-w-2xl text-muted-foreground">
          <p>WOMMAT traite vos données de santé avec le plus haut niveau de confidentialité.</p>
          <p>Cette page sera complétée selon la réglementation en vigueur (RGPD/loi sénégalaise sur la protection des données).</p>
        </div>
      </div>
    </div>
  );
}
