import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/legal/mentions")({
  head: () => ({
    meta: [
      { title: "Mentions légales — WOMMAT" },
      { name: "description", content: "Mentions légales de WOMMAT, plateforme sénégalaise de santé numérique." },
      { property: "og:title", content: "Mentions légales — WOMMAT" },
      { property: "og:description", content: "Mentions légales de WOMMAT, plateforme sénégalaise de santé numérique." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "/legal/mentions" },
    ],
    links: [{ rel: "canonical", href: "/legal/mentions" }],
  }),
  component: LegalPage,
});

function LegalPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="container-prose flex-1 py-12">
        <Link to="/" className="text-sm text-brand hover:underline">← Accueil</Link>
        <h1 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">Mentions légales</h1>
        <div className="prose prose-sm mt-6 max-w-2xl text-muted-foreground">
          <p>Éditeur : WOMMAT — SOFRACO, villa n°123, Thiès, Sénégal.</p>
          <p>Contact : contact@wommat.sn</p>
          <p>Directeur de la publication : à compléter.</p>
          <p>Hébergement : à compléter.</p>
          <p className="text-xs italic">Contenu à finaliser avec votre conseiller juridique.</p>
        </div>
      </div>
    </div>
  );
}
