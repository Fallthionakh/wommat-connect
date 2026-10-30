import { Link } from "@tanstack/react-router";
import { Facebook, Linkedin, Mail } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { WHATSAPP_CONSEILLER_URL } from "@/lib/whatsapp";
import { Logo } from "./Logo";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/store-links";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-prose grid gap-8 py-8 md:grid-cols-4">
        <div className="md:col-span-2 space-y-4">
          <Logo />
          <p className="max-w-sm text-sm text-muted-foreground">
            La plateforme sénégalaise de santé numérique qui simplifie le
            parcours de soins pour patients, structures et professionnels.
          </p>
          <div className="flex gap-3">
            {[
              { Icon: WhatsAppIcon, href: WHATSAPP_CONSEILLER_URL, label: "WhatsApp" },
              { Icon: Facebook, href: "#", label: "Facebook" },
              { Icon: Linkedin, href: "#", label: "LinkedIn" },
              { Icon: Mail, href: "mailto:wommatsn@gmail.com", label: "Email" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:border-brand hover:text-brand"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground">Navigation</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {[
              { to: "/", label: "Accueil" },
              { to: "/solution", label: "Organisations" },
              { to: "/fonctionnalites", label: "Fonctionnalités" },
              { to: "/utilisateurs", label: "Utilisateurs" },
              { to: "/demonstration", label: "Démonstration" },
              { to: "/partenaires", label: "Partenaires" },
              { to: "/vision", label: "Notre vision" },
              { to: "/faq", label: "FAQ" },
              { to: "/contact", label: "Contact" },
            ].map((link) => <li key={link.to}><Link to={link.to} className="hover:text-brand">{link.label}</Link></li>)}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground">Légal</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><Link to="/legal/mentions" className="hover:text-foreground">Mentions légales</Link></li>
            <li><Link to="/legal/privacy" className="hover:text-foreground">Politique de confidentialité</Link></li>
            <li><Link to="/legal/terms" className="hover:text-foreground">Conditions générales</Link></li>
          </ul>
          <div className="mt-5 flex flex-col gap-2">
            <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-xs font-medium hover:border-brand">
              <span aria-hidden>▶</span> Google Play
            </a>
            <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 text-xs font-medium hover:border-brand">
              <span aria-hidden></span> App Store
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-prose flex flex-col gap-3 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} WOMMAT. Tous droits réservés.</p>
          <p>SOFRACO, villa n°123, Thiès, Sénégal — Santé numérique pour tous.</p>
        </div>
      </div>
    </footer>
  );
}
