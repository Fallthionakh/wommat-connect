import { motion } from "motion/react";
import { Check, X } from "lucide-react";
import { COMPARISON } from "@/content/wommat";
import { SectionHeading } from "../SectionHeading";

export function ComparisonSection() {
  return (
    <section className="py-10 md:py-14">
      <div className="container-prose">
        <SectionHeading
          eyebrow="Pourquoi choisir WOMMAT"
          title="Avant / Après WOMMAT."
          subtitle="Une différence concrète, sur tous les aspects du parcours de soins."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="surface-card overflow-hidden"
        >
          <div className="grid grid-cols-[1fr_1fr_1fr] border-b border-border bg-muted/50 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:px-6">
            <div></div>
            <div className="text-center">Sans WOMMAT</div>
            <div className="text-center text-brand">Avec WOMMAT</div>
          </div>
          {COMPARISON.map((row, i) => (
            <div
              key={row.topic}
              className={`grid grid-cols-[1fr_1fr_1fr] items-center gap-2 px-4 py-4 text-sm sm:px-6 ${
                i % 2 === 0 ? "bg-background" : "bg-surface/50"
              }`}
            >
              <div className="font-semibold text-foreground">{row.topic}</div>
              <div className="flex items-start gap-2 text-muted-foreground">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                <span>{row.without}</span>
              </div>
              <div className="flex items-start gap-2 text-foreground">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-health" />
                <span>{row.with}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
