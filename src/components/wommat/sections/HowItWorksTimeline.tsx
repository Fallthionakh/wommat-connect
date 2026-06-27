import { motion } from "motion/react";
import { PATIENT_JOURNEY } from "@/content/wommat";
import { SectionHeading } from "../SectionHeading";

export function HowItWorksTimeline() {
  return (
    <section id="comment" className="bg-surface py-20 md:py-28">
      <div className="container-prose">
        <SectionHeading
          eyebrow="Comment ça fonctionne"
          title="10 étapes simples pour reprendre le contrôle de votre santé."
        />

        <div className="relative mx-auto max-w-2xl">
          {/* Vertical line */}
          <div className="absolute left-6 top-2 bottom-2 w-px bg-gradient-to-b from-brand via-brand/40 to-health md:left-1/2 md:-translate-x-1/2" />

          <ol className="space-y-6">
            {PATIENT_JOURNEY.map((step, i) => (
              <motion.li
                key={step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className={`relative grid grid-cols-[3rem_1fr] items-center gap-4 md:grid-cols-2 md:gap-12 ${
                  i % 2 === 0 ? "" : "md:[&>*:first-child]:order-2"
                }`}
              >
                <div className="relative flex items-center md:justify-center">
                  <div className="z-10 flex h-12 w-12 items-center justify-center rounded-full border-4 border-surface bg-brand text-sm font-bold text-brand-foreground shadow-lg">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                </div>
                <div className="surface-card p-4">
                  <p className="text-sm font-semibold text-foreground">{step}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
