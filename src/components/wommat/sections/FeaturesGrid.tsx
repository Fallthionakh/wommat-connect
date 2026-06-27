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
    <section id="fonctionnalites" className="relative overflow-hidden py-12 md:py-16">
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

        <div className="grid gap-2.5 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {FEATURES.map((f, i) => {
            const g = GRADIENTS[i % GRADIENTS.length];
            const isSpot = i === spot;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.35, delay: (i % 5) * 0.04, type: "spring", stiffness: 200, damping: 22 }}
                whileHover={{ y: -3 }}
                className={`group surface-card relative overflow-hidden p-2.5 transition-all duration-500 ${
                  isSpot ? `ring-2 ${g.ring} shadow-md ${g.glow}` : "hover:shadow-md"
                }`}
              >
                <motion.div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-6 -top-6 h-16 w-16 rounded-full bg-gradient-to-br ${g.orb} blur-xl`}
                  animate={isSpot ? { scale: [1, 1.4, 1], opacity: [0.5, 1, 0.5] } : { scale: 1, opacity: 0.3 }}
                  transition={{ duration: 2.2, repeat: isSpot ? Infinity : 0, ease: "easeInOut" }}
                />
                <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                <div className="relative flex items-start gap-2">
                  <motion.div
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-gradient-to-br ${g.pill} text-white shadow ${g.glow}`}
                    animate={isSpot ? { rotate: [0, -6, 6, 0], scale: [1, 1.1, 1] } : { rotate: 0, scale: 1 }}
                    transition={{ duration: 1.4, ease: "easeInOut" }}
                  >
                    <f.icon className="h-3.5 w-3.5" />
                  </motion.div>
                  <div className="min-w-0">
                    <h3 className="text-[11px] font-semibold leading-tight text-foreground">{f.title}</h3>
                    <p className="mt-0.5 line-clamp-2 text-[10px] leading-snug text-muted-foreground">{f.desc}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
