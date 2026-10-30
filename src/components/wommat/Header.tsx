import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Menu, X, Download, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { NAV_LINKS } from "@/content/wommat";
import { Button } from "@/components/ui/button";
import { handleDownloadClick } from "@/lib/store-links";

const PILL_BASE =
  "group relative inline-flex h-9 items-center justify-center gap-1.5 overflow-hidden rounded-full px-3.5 text-[13px] font-semibold ring-1 transition-all duration-300";

const PILL_IDLE =
  "bg-gradient-to-r from-brand/10 via-sky-500/14 to-brand/18 text-brand-ink ring-brand/15 " +
  "hover:-translate-y-0.5 hover:from-brand/20 hover:via-sky-500/26 hover:to-brand/30 hover:text-brand " +
  "hover:shadow-md hover:shadow-brand/25 hover:ring-brand/35";

const PILL_ACTIVE =
  "bg-gradient-to-r from-brand via-sky-500 to-brand-ink text-brand-foreground ring-white/35 shadow-lg shadow-brand/40";

const PILL_ACTIVE_MOBILE =
  "bg-gradient-to-r from-brand via-sky-500 to-brand-ink text-brand-foreground ring-white/35 shadow-md shadow-brand/35";

function PillShine() {
  return (
    <motion.span
      aria-hidden
      className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent"
      animate={{ x: ["-100%", "220%"] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", repeatDelay: 1.6 }}
    />
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useLocation({ select: (location) => location.pathname });
  useEffect(() => { setOpen(false); }, [pathname]);

  const mobileLinks = [
    { to: "/", label: "Accueil" },
    ...NAV_LINKS,
    { to: "/vision", label: "Notre vision" },
  ] as const;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="container-prose flex h-20 items-center justify-between gap-4">
        <Link to="/" aria-label="WOMMAT — accueil"><Logo /></Link>
        <nav className="hidden items-center gap-1.5 xl:flex" aria-label="Navigation principale">
          {NAV_LINKS.map((link, index) => {
            const isActive = pathname === link.to;
            return (
              <motion.div
                key={link.to}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.04 * index, duration: 0.35, ease: "easeOut" }}
              >
                <Link
                  to={link.to}
                  aria-current={isActive ? "page" : undefined}
                  className={`${PILL_BASE} ${isActive ? PILL_ACTIVE : PILL_IDLE}`}
                >
                  {isActive && <PillShine />}
                  <span className="relative">{link.label}</span>
                </Link>
              </motion.div>
            );
          })}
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
          <div className="container-prose grid gap-1.5 py-4">
            {mobileLinks.map((link, index) => {
              const isActive = pathname === link.to;
              return (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.03 * index, duration: 0.3, ease: "easeOut" }}
                >
                  <Link
                    to={link.to}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`${PILL_BASE} h-10 w-full justify-start px-4 ${isActive ? PILL_ACTIVE_MOBILE : PILL_IDLE}`}
                  >
                    {isActive && <PillShine />}
                    <span className="relative">{link.label}</span>
                  </Link>
                </motion.div>
              );
            })}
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
