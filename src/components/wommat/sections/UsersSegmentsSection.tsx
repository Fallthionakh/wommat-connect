import { motion } from "motion/react";
import { Check } from "lucide-react";
import { USER_SEGMENTS } from "@/content/wommat";
import { SectionHeading } from "../SectionHeading";

export function UsersSegmentsSection() {
  return (
    <section id="utilisateurs" className="py-10 md:py-14">
      <div className="container-prose">
        <SectionHeading
          eyebrow="Les utilisateurs"
          title="Une plateforme, quatre écosystèmes connectés."
        />

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {USER_SEGMENTS.map((seg, i) => {
            const accent = seg.color === "health" ? "health" : "brand";
            return (
              <motion.div
                key={seg.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="surface-card relative overflow-hidden p-6 transition-all hover:-translate-y-1"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1 ${
                    accent === "health" ? "bg-health" : "bg-brand"
                  }`}
                />
                <h3 className="text-lg font-bold text-foreground">{seg.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {seg.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          accent === "health" ? "text-health" : "text-brand"
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
