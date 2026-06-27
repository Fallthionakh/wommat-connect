import { motion } from "motion/react";
import { PAIN_POINTS } from "@/content/wommat";
import { SectionHeading } from "../SectionHeading";

export function PainPointsSection() {
  return (
    <section id="pourquoi" className="py-20 md:py-28">
      <div className="container-prose">
        <SectionHeading
          eyebrow="Pourquoi WOMMAT"
          title="Le parcours de soins, aujourd'hui, est trop complexe."
          subtitle="Patients comme structures de santé font face aux mêmes obstacles. Nous les éliminons un par un."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PAIN_POINTS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="group surface-card p-6 transition-all hover:-translate-y-1 hover:border-brand/30"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
                <p.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-foreground">{p.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
