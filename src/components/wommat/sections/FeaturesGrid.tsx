import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { FEATURES } from "@/content/wommat";
import { SectionHeading } from "../SectionHeading";
import logoAsset from "@/assets/wommat-logo.png.asset.json";

const GRADIENTS = [
  { pill: "from-blue-500 to-cyan-500", glow: "shadow-blue-500/30", ring: "ring-blue-300/50", orb: "from-blue-500/30 to-cyan-400/0" },
  { pill: "from-emerald-500 to-teal-500", glow: "shadow-emerald-500/30", ring: "ring-emerald-300/50", orb: "from-emerald-500/30 to-teal-400/0" },
  { pill: "from-orange-500 to-amber-500", glow: "shadow-orange-500/30", ring: "ring-orange-300/50", orb: "from-orange-500/30 to-amber-400/0" },
  { pill: "from-indigo-500 to-violet-500", glow: "shadow-indigo-500/30", ring: "ring-indigo-300/50", orb: "from-indigo-500/30 to-violet-400/0" },
  { pill: "from-rose-500 to-red-500", glow: "shadow-rose-500/30", ring: "ring-rose-300/50", orb: "from-rose-500/30 to-red-400/0" },
  { pill: "from-cyan-500 to-sky-500", glow: "shadow-cyan-500/30", ring: "ring-cyan-300/50", orb: "from-cyan-500/30 to-sky-400/0" },
] as const;

export function FeaturesGrid() {
  const [spot, setSpot] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSpot((v) => (v + 1) % FEATURES.length), 1800);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="fonctionnalites" className="relative overflow-hidden py-20 md:py-28">
      {/* ambient blobs */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute top-1/3 right-10 h-56 w-56 rounded-full bg-orange-500/10 blur-3xl" />
      </div>

      <div className="container-prose">
        <SectionHeading
          eyebrow="Fonctionnalités"
          title="Tout ce dont vous avez besoin, dans une seule app."
          subtitle="15 fonctionnalités pensées pour patients, structures, pharmacies et professionnels."
        />

        {/* floating badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-10 flex w-fit items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-1.5 text-xs font-semibold text-muted-foreground backdrop-blur"
        >
          <img src={logoAsset.url} alt="" aria-hidden="true" className="h-4 w-auto grayscale" />
          <Sparkles className="h-3.5 w-3.5 text-amber-500" />
          <span>Une seule app. Tout le parcours de soins.</span>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {FEATURES.map((f, i) => {
            const g = GRADIENTS[i % GRADIENTS.length];
            const isSpot = i === spot;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: (i % 4) * 0.06, type: "spring", stiffness: 180, damping: 20 }}
                whileHover={{ y: -6 }}
                className={`group surface-card relative overflow-hidden p-5 transition-all duration-500 ${
                  isSpot ? `ring-2 ${g.ring} shadow-xl ${g.glow}` : "hover:shadow-lg"
                }`}
              >
                {/* animated radial orb */}
                <motion.div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br ${g.orb} blur-2xl`}
                  animate={isSpot ? { scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] } : { scale: 1, opacity: 0.3 }}
                  transition={{ duration: 2.2, repeat: isSpot ? Infinity : 0, ease: "easeInOut" }}
                />
                {/* shine on hover */}
                <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                <div className="relative">
                  <motion.div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${g.pill} text-white shadow-lg ${g.glow}`}
                    animate={isSpot ? { rotate: [0, -6, 6, 0], scale: [1, 1.08, 1] } : { rotate: 0, scale: 1 }}
                    transition={{ duration: 1.4, ease: "easeInOut" }}
                    whileHover={{ rotate: -8, scale: 1.1 }}
                  >
                    <f.icon className="h-5 w-5" />
                  </motion.div>
                  <h3 className="mt-4 text-sm font-semibold text-foreground">{f.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{f.desc}</p>

                  {/* underline accent */}
                  <motion.div
                    className={`mt-4 h-0.5 rounded-full bg-gradient-to-r ${g.pill}`}
                    initial={{ scaleX: 0, originX: 0 }}
                    animate={{ scaleX: isSpot ? 1 : 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
