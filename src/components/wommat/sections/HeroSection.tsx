import { Link } from "@tanstack/react-router";
import { AppLogo } from "../Logo";
import { handleDownloadClick } from "@/lib/store-links";
import { motion } from "motion/react";
import { ArrowRight, Download, PlayCircle, Shield, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import wommatLogo from "@/assets/wommat-logo-glow.png.asset.json";

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden pt-8 pb-10 sm:pt-10 md:pb-12">
      {/* Background orbs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-brand/15 blur-3xl" />
        <div className="absolute top-20 -right-32 h-[28rem] w-[28rem] rounded-full bg-health/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,oklch(0.97_0.025_255)_0%,transparent_50%)]" />
      </div>

      <div className="container-prose grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-6"
          >
            <motion.img
              src={wommatLogo.url}
              alt="WOMMAT"
              animate={{ y: [0, -6, 0], filter: ["drop-shadow(0 0 18px rgba(37,99,235,0.45))", "drop-shadow(0 0 32px rgba(37,99,235,0.75))", "drop-shadow(0 0 18px rgba(37,99,235,0.45))"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="h-20 w-auto sm:h-24 md:h-28"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.2 }}
            className="relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-brand via-sky-500 to-health px-4 py-1.5 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-brand/40 ring-1 ring-white/30"
          >
            <motion.span
              aria-hidden
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent"
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", repeatDelay: 1.2 }}
            />
            <motion.span
              aria-hidden
              animate={{ rotate: [0, 20, -10, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <Sparkles className="h-3.5 w-3.5" />
            </motion.span>
            <span className="relative">HealthTech sénégalaise</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-[4rem]"
          >
            La santé connectée<br />
            qui <span className="gradient-text">simplifie votre parcours</span> de soins.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg"
          >
            Prenez rendez-vous, recevez vos résultats, trouvez une pharmacie
            de garde, suivez votre file d'attente et échangez avec votre
            structure de santé, le tout depuis votre téléphone.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Button asChild size="lg" className="h-12 rounded-full px-6 text-sm shadow-lg shadow-brand/25">
              <Link to="/telecharger" onClick={handleDownloadClick}>
                <Download className="mr-1 h-4 w-4" />
                Télécharger l'application
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 rounded-full px-6 text-sm">
              <Link to="/contact">
                <PlayCircle className="mr-1 h-4 w-4" />
                Demander une démonstration
              </Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground"
          >
            <span className="inline-flex items-center gap-1.5"><Shield className="h-3.5 w-3.5 text-health" /> Chiffrement bout en bout</span>
            <span className="inline-flex items-center gap-1.5"><Shield className="h-3.5 w-3.5 text-health" /> Conformité données santé</span>
            <span className="inline-flex items-center gap-1.5"><ArrowRight className="h-3.5 w-3.5 text-brand" /> Disponible 24/7</span>
          </motion.div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

function HeroVisual() {
  const steps = [
    { label: "Rendez-vous confirmé", time: "Aujourd'hui · 14h00" },
    { label: "Résultats disponibles", time: "Il y a 2 min" },
    { label: "Pharmacie de garde", time: "À 450 m" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.1 }}
      className="relative mx-auto w-full max-w-xs"
    >
      <div className="relative aspect-[9/16] w-full">
        {/* Phone frame */}
        <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-brand-ink to-brand p-2 shadow-2xl shadow-brand/30">
          <div className="relative h-full w-full overflow-hidden rounded-[2.1rem] bg-background">
            {/* Status */}
            <div className="flex items-center justify-between px-6 pt-5 text-[10px] font-semibold text-muted-foreground">
              <span>09:41</span>
              <AppLogo className="h-8 w-8 rounded-full" />
            </div>

            <div className="px-5 pt-4">
              <p className="text-[11px] text-muted-foreground">Bonjour Aïssatou</p>
              <h3 className="text-lg font-bold text-foreground">Votre santé, simplifiée.</h3>
            </div>

            <div className="mt-4 space-y-3 px-5">
              {steps.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.15, duration: 0.4 }}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card p-3"
                >
                  <div className="h-9 w-9 shrink-0 rounded-lg bg-brand-soft" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-foreground">{s.label}</p>
                    <p className="truncate text-[10px] text-muted-foreground">{s.time}</p>
                  </div>
                  <div className="h-2 w-2 rounded-full bg-health" />
                </motion.div>
              ))}
            </div>

            <div className="absolute inset-x-5 bottom-5 rounded-2xl bg-gradient-to-br from-brand to-brand-ink p-4 text-white">
              <p className="text-[10px] opacity-80">Prochain rendez-vous</p>
              <p className="mt-1 text-sm font-bold">Dr. Diop · Cardiologie</p>
              <p className="mt-0.5 text-[10px] opacity-80">Clinique du Cap · 14:00</p>
            </div>
          </div>
        </div>

        {/* Floating cards */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-6 top-24 hidden rounded-2xl border border-border bg-card p-3 shadow-xl sm:block"
        >
          <p className="text-[10px] font-semibold uppercase text-brand">File d'attente</p>
          <p className="mt-1 text-2xl font-bold text-foreground">3<span className="text-base font-medium text-muted-foreground">e</span></p>
          <p className="text-[10px] text-muted-foreground">ETA · 12 min</p>
        </motion.div>

        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute -right-4 top-44 hidden rounded-2xl border border-border bg-card p-3 shadow-xl sm:block"
        >
          <p className="text-[10px] font-semibold uppercase text-health">Paiement réussi</p>
          <p className="mt-1 text-sm font-bold text-foreground">15 000 FCFA</p>
          <p className="text-[10px] text-muted-foreground">Consultation</p>
        </motion.div>
      </div>
    </motion.div>
  );
}
