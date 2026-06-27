import { motion } from "motion/react";
import { FEATURES } from "@/content/wommat";
import { SectionHeading } from "../SectionHeading";

export function FeaturesGrid() {
  return (
    <section id="fonctionnalites" className="py-20 md:py-28">
      <div className="container-prose">
        <SectionHeading
          eyebrow="Fonctionnalités"
          title="Tout ce dont vous avez besoin, dans une seule app."
          subtitle="16 fonctionnalités pensées pour patients, structures, pharmacies et professionnels."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.35, delay: (i % 4) * 0.05 }}
              className="group surface-card relative overflow-hidden p-5 transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg hover:shadow-brand/10"
            >
              <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-brand/5 opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-brand-ink text-white shadow-md shadow-brand/20">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-sm font-semibold text-foreground">{f.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
