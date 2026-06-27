import { motion } from "motion/react";
import { Brain, Globe2, HeartPulse, Lightbulb, ShieldCheck, Sparkles, Users } from "lucide-react";

const PILLARS = [
  { Icon: Lightbulb, label: "Innovation", color: "from-amber-400 to-orange-500" },
  { Icon: Sparkles, label: "Transformation numérique", color: "from-sky-400 to-blue-500" },
  { Icon: HeartPulse, label: "Santé connectée", color: "from-rose-400 to-pink-500" },
  { Icon: Globe2, label: "Vision Sénégal 2050", color: "from-emerald-400 to-teal-500" },
  { Icon: Brain, label: "Intelligence artificielle", color: "from-violet-400 to-indigo-500" },
  { Icon: Users, label: "Inclusion numérique", color: "from-cyan-400 to-sky-500" },
  { Icon: ShieldCheck, label: "Accessibilité", color: "from-green-400 to-emerald-500" },
];

export function VisionSection() {
  return (
    <section className="relative overflow-hidden bg-surface py-10 md:py-14">
      {/* Soft animated ambient orbs */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 h-72 w-72 rounded-full bg-brand/15 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -25, 0], y: [0, 25, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-health/15 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, 20, 0], y: [0, 15, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-pink-300/10 via-violet-300/10 to-amber-300/10 blur-3xl"
        />
      </div>

      <div className="container-prose">
        <div className="mx-auto max-w-3xl text-center">
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 rounded-full border border-brand/20 bg-brand-soft px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand"
          >
            <Sparkles className="h-3 w-3" />
            Notre vision
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-4 text-3xl font-bold text-foreground sm:text-4xl md:text-5xl"
          >
            Vers une{" "}
            <span className="relative inline-block">
              <span className="gradient-text">démocratisation</span>
              <motion.span
                aria-hidden
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                className="absolute -bottom-1 left-0 h-1 w-full origin-left rounded-full bg-gradient-to-r from-brand via-health to-brand"
              />
            </span>
            <br />
            de l'accès aux soins.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 text-base text-muted-foreground sm:text-lg"
          >
            WOMMAT construit l'infrastructure numérique de la santé sénégalaise
            et africaine — accessible, intelligente, inclusive. Notre mission :
            faire de la qualité des soins un droit, pas un privilège géographique.
          </motion.p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
          }}
          className="mt-14 flex flex-wrap justify-center gap-3"
        >
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.label}
              variants={{
                hidden: { opacity: 0, y: 18, scale: 0.9 },
                show: { opacity: 1, y: 0, scale: 1 },
              }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              whileHover={{ y: -4, scale: 1.05 }}
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-sm transition-shadow hover:shadow-md"
            >
              <motion.span
                animate={{ y: [0, -3, 0] }}
                transition={{
                  duration: 3 + (i % 3) * 0.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.15,
                }}
                className={`flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br ${p.color} text-white shadow-sm`}
              >
                <p.Icon className="h-3.5 w-3.5" />
              </motion.span>
              {p.label}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
