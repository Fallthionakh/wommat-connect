import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X, Download, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { NAV_LINKS } from "@/content/wommat";
import { Button } from "@/components/ui/button";
import { handleDownloadClick } from "@/lib/store-links";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useLocation({ select: (location) => location.pathname });
  useEffect(() => { setOpen(false); }, [pathname]);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="container-prose flex h-20 items-center justify-between gap-4">
        <Link to="/" aria-label="WOMMAT — accueil"><Logo /></Link>
        <nav className="hidden items-center gap-1 xl:flex" aria-label="Navigation principale">
          {NAV_LINKS.map((link) => (
            <Button key={link.to} asChild variant="ghost" size="sm" className="h-9 px-2.5">
              <Link to={link.to} activeOptions={{ exact: true }} activeProps={{ className: "bg-brand-soft text-brand" }} inactiveProps={{ className: "text-muted-foreground" }}>{link.label}</Link>
            </Button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild variant="outline" size="sm" className="hidden sm:inline-flex">
            <Link to="/contact">Contact <ArrowUpRight /></Link>
          </Button>
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link to="/telecharger" onClick={handleDownloadClick}><Download /> Télécharger</Link>
          </Button>
          <Button variant="outline" size="icon" className="xl:hidden" onClick={() => setOpen((value) => !value)} aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={open} aria-controls="mobile-navigation">
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <nav id="mobile-navigation" className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-border bg-background xl:hidden" aria-label="Navigation mobile">
          <div className="container-prose grid gap-1 py-4">
            {[{ to: "/", label: "Accueil" }, ...NAV_LINKS, { to: "/vision", label: "Notre vision" }].map((link) => (
              <Button key={link.to} asChild variant="ghost" className="justify-start">
                <Link to={link.to} onClick={() => setOpen(false)} activeOptions={{ exact: true }} activeProps={{ className: "bg-brand-soft text-brand" }}>{link.label}</Link>
              </Button>
            ))}
            <div className="mt-3 flex flex-wrap gap-2 border-t border-border pt-4">
              <Button asChild variant="outline"><Link to="/contact" onClick={() => setOpen(false)}>Contact <ArrowUpRight /></Link></Button>
              <Button asChild><Link to="/telecharger" onClick={(event) => { handleDownloadClick(event); setOpen(false); }}><Download /> Télécharger</Link></Button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
