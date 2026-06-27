import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/wommat/Header";
import { Footer } from "@/components/wommat/Footer";

export const Route = createFileRoute("/legal/terms")({
  head: () => ({
    meta: [
      { title: "Conditions générales — WOMMAT" },
      { name: "description", content: "Conditions générales d'utilisation de WOMMAT." },
      { property: "og:title", content: "Conditions générales — WOMMAT" },
      { property: "og:url", content: "/legal/terms" },
    ],
    links: [{ rel: "canonical", href: "/legal/terms" }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="container-prose flex-1 py-32">
        <Link to="/" className="text-sm text-brand hover:underline">← Accueil</Link>
        <h1 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">Conditions générales</h1>
        <div className="prose prose-sm mt-6 max-w-2xl text-muted-foreground">
          <p>Les présentes conditions encadrent l'utilisation de la plateforme WOMMAT.</p>
          <p>Document à finaliser avec votre conseiller juridique.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
