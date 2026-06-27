import { motion } from "motion/react";
import { Brain, Globe2, HeartPulse, Lightbulb, ShieldCheck, Sparkles, Users } from "lucide-react";

const PILLARS = [
  { Icon: Lightbulb, label: "Innovation" },
  { Icon: Sparkles, label: "Transformation numérique" },
  { Icon: HeartPulse, label: "Santé connectée" },
  { Icon: Globe2, label: "Vision Sénégal 2050" },
  { Icon: Brain, label: "Intelligence artificielle" },
  { Icon: Users, label: "Inclusion numérique" },
  { Icon: ShieldCheck, label: "Accessibilité" },
];

export function VisionSection() {
  return (
    <section className="relative overflow-hidden bg-surface py-20 md:py-28">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 h-72 w-72 rounded-full bg-brand/10 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-health/10 blur-3xl" />
      </div>
      <div className="container-prose">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-brand/20 bg-brand-soft px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand">
            Notre vision
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-4 text-3xl font-bold text-foreground sm:text-4xl md:text-5xl"
          >
            Vers une <span className="gradient-text">démocratisation</span><br />
            de l'accès aux soins.
          </motion.h2>
          <p className="mt-5 text-base text-muted-foreground sm:text-lg">
            WOMMAT construit l'infrastructure numérique de la santé sénégalaise
            et africaine — accessible, intelligente, inclusive. Notre mission :
            faire de la qualité des soins un droit, pas un privilège géographique.
          </p>
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-3">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-sm"
            >
              <p.Icon className="h-4 w-4 text-brand" />
              {p.label}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
