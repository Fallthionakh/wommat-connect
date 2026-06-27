import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { SOLUTION_FLOW } from "@/content/wommat";
import { SectionHeading } from "../SectionHeading";

export function SolutionFlowSection() {
  return (
    <section id="solution" className="bg-surface py-20 md:py-28">
      <div className="container-prose">
        <SectionHeading
          eyebrow="Notre solution"
          title="Un parcours fluide, du rendez-vous au suivi."
          subtitle="WOMMAT orchestre chaque étape de votre parcours de soins dans une seule application sécurisée."
        />

        <div className="relative">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {SOLUTION_FLOW.map((step, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                className="flex items-center gap-3"
              >
                <div
                  className={`rounded-full border px-4 py-2 text-sm font-medium shadow-sm transition-colors ${
                    i === 0
                      ? "border-brand bg-brand text-brand-foreground"
                      : i === SOLUTION_FLOW.length - 1
                      ? "border-health bg-health-soft text-health"
                      : "border-border bg-card text-foreground"
                  }`}
                >
                  {step}
                </div>
                {i < SOLUTION_FLOW.length - 1 && (
                  <ArrowRight className="hidden h-4 w-4 text-muted-foreground sm:block" aria-hidden />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
