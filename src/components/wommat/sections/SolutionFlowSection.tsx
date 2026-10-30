import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { motion } from "motion/react";

import { Activity, Clock, Gauge, BellRing, ArrowRight, TrendingUp, Building2 } from "lucide-react";
import { SectionHeading } from "../SectionHeading";
import { WhatsAppIcon } from "../WhatsAppIcon";
import { WHATSAPP_CONSEILLER_URL } from "@/lib/whatsapp";
import logoAsset from "@/assets/wommat-logo.png.asset.json";

const PILLARS = [
  {
    icon: Activity,
    title: "Gestion des flux",
    desc: "Files d'attente fluidifiées, rendez-vous orchestrés, guichets désengorgés.",
    grad: "from-blue-500 to-cyan-500",
    metric: "−60% d'attente",
  },
  {
    icon: Clock,
    title: "Maîtrise du temps",
    desc: "Chaque minute compte : personnel et patients gagnent en sérénité.",
    grad: "from-emerald-500 to-teal-500",
    metric: "+3h / jour économisées",
  },
  {
    icon: Gauge,
    title: "Optimisation opérationnelle",
    desc: "Tableaux de bord, statistiques temps réel, décisions éclairées.",
    grad: "from-indigo-500 to-violet-500",
    metric: "+40% de productivité",
  },
  {
    icon: BellRing,
    title: "Informer bien et à temps",
    desc: "Notifications ciblées : annulations, résultats, rappels, alertes grèves.",
    grad: "from-orange-500 to-amber-500",
    metric: "0 patient oublié",
  },
] as const;

export function SolutionFlowSection() {
  return (
    <section
      id="organisations"
      className="relative overflow-hidden bg-gradient-to-b from-background via-surface to-background py-8 md:py-11"
    >
      {/* ambient */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/3 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl" />
      </div>

      <div className="container-prose">
        <SectionHeading
          eyebrow="Pour les organisations de santé"
          title="Reprenez le contrôle de vos flux, de votre temps et de vos données."
          subtitle="WOMMAT équipe hôpitaux, cliniques, centres de santé, pharmacies et laboratoires d'une infrastructure numérique clé en main."
        />

        {/* Pillars */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.08, type: "spring", stiffness: 180, damping: 20 }}
              whileHover={{ y: -6 }}
              className="group surface-card relative overflow-hidden p-6"
            >
              <div
                className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${p.grad} opacity-20 blur-2xl transition-opacity duration-500 group-hover:opacity-40`}
              />
              <div className="relative">
                <motion.div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${p.grad} text-white shadow-lg`}
                  whileHover={{ rotate: -6, scale: 1.08 }}
                >
                  <p.icon className="h-6 w-6" />
                </motion.div>
                <h3 className="mt-4 text-base font-bold text-foreground">{p.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                <div className="mt-5 flex items-center gap-2 text-xs font-semibold text-foreground">
                  <TrendingUp className="h-3.5 w-3.5 text-emerald-500" />
                  <span>{p.metric}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative mt-14 overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-brand-ink via-brand to-blue-700 p-8 shadow-2xl shadow-brand/30 md:p-12"
        >
          {/* decorative grid */}
          <div
            className="absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
          {/* floating blobs */}
          <motion.div
            className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-400/30 blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl"
            animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />

          <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div className="text-white">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold backdrop-blur">
                <img src={logoAsset.url} alt="" aria-hidden="true" className="h-3.5 w-auto" />
                <span>Pour hôpitaux, cliniques, laboratoires & pharmacies</span>
              </div>
              <h3 className="font-display mt-5 text-2xl font-black leading-tight md:text-4xl">
                Rejoignez le réseau WOMMAT.
                <br />
                <span className="bg-gradient-to-r from-cyan-200 to-emerald-200 bg-clip-text text-transparent">
                  Modernisez votre structure en 7 jours.
                </span>
              </h3>
              <p className="mt-4 max-w-xl text-base text-white/80 md:text-lg">
                Déploiement accompagné, formation des équipes, support continu. Aucun investissement
                matériel — vos patients vous trouvent, vous communiquez, vous pilotez.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild size="lg" variant="secondary" className="group h-auto rounded-full px-6 py-3 font-bold">
                  <Link to="/contact">
                    Enrôler ma structure
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <a
                  href={WHATSAPP_CONSEILLER_URL}
                  target="_top"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-all hover:border-whatsapp/70 hover:bg-whatsapp/20"
                >
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-background">
                    <WhatsAppIcon className="h-4 w-4 text-whatsapp" />
                  </span>
                  Parler à un conseiller
                </a>
              </div>
              <p className="mt-4 text-xs text-white/70">
                Démo personnalisée · sans engagement · réponse sous 24 h
              </p>
            </div>

            {/* Right: animated stat card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-xl"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
                  <Building2 className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/70">
                    Impact moyen
                  </p>
                  <p className="text-sm font-bold text-white">après 90 jours</p>
                </div>
              </div>
              <div className="mt-5 space-y-4">
                {[
                  { label: "Temps d'attente patient", val: "−60%", color: "from-emerald-300 to-emerald-100" },
                  { label: "Rendez-vous honorés", val: "+45%", color: "from-cyan-300 to-cyan-100" },
                  { label: "Charge guichet/téléphone", val: "−70%", color: "from-amber-300 to-amber-100" },
                ].map((s, k) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 + k * 0.1 }}
                  >
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-white/80">{s.label}</span>
                      <span className={`bg-gradient-to-r ${s.color} bg-clip-text text-base font-black text-transparent`}>
                        {s.val}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: ["+45%", "−60%", "−70%"].includes(s.val) ? "85%" : "70%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.5 + k * 0.1, ease: "easeOut" }}
                        className={`h-full rounded-full bg-gradient-to-r ${s.color}`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
