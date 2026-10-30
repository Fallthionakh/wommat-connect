import { Link } from "@tanstack/react-router";
import { Facebook, Linkedin, Mail } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { WHATSAPP_CONSEILLER_URL } from "@/lib/whatsapp";
import { Logo } from "./Logo";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/store-links";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-prose grid gap-6 py-5 md:grid-cols-[1.5fr_1fr_1fr]">
        <div className="space-y-2.5">
          <Logo />
          <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
            La plateforme sénégalaise de santé numérique qui simplifie le
            parcours de soins pour patients, structures et professionnels.
          </p>
          <div className="flex gap-2 pt-1">
            {[
              { Icon: WhatsAppIcon, href: WHATSAPP_CONSEILLER_URL, label: "WhatsApp", iconClass: "text-whatsapp" },
              { Icon: Facebook, href: "#", label: "Facebook", iconClass: "" },
              { Icon: Linkedin, href: "#", label: "LinkedIn", iconClass: "" },
              { Icon: Mail, href: "mailto:wommatsn@gmail.com", label: "Email", iconClass: "" },
            ].map(({ Icon, href, label, iconClass }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={href.startsWith("http") ? "_top" : undefined}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:border-brand hover:text-brand"
              >
                <Icon className={`h-3.5 w-3.5 ${iconClass}`} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wide text-foreground">Navigation</h3>
          <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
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
          <h3 className="text-xs font-semibold uppercase tracking-wide text-foreground">Légal</h3>
          <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
            <li><Link to="/legal/mentions" className="hover:text-foreground">Mentions légales</Link></li>
            <li><Link to="/legal/privacy" className="hover:text-foreground">Politique de confidentialité</Link></li>
            <li><Link to="/legal/terms" className="hover:text-foreground">Conditions générales</Link></li>
          </ul>
          <div className="mt-3 flex flex-wrap gap-2">
            <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-2.5 py-1.5 text-[11px] font-medium hover:border-brand">
              <span aria-hidden>▶</span> Google Play
            </a>
            <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-2.5 py-1.5 text-[11px] font-medium hover:border-brand">
              <span aria-hidden></span> App Store
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-prose flex flex-col gap-1 py-3 text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} WOMMAT. Tous droits réservés.</p>
          <p>SOFRACO, villa n°123, Thiès, Sénégal — Santé numérique pour tous.</p>
        </div>
      </div>
    </footer>
  );
}
