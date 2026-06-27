import { motion, useInView, useMotionValue, useTransform, animate } from "motion/react";
import { useEffect, useRef } from "react";
import { KEY_NUMBERS } from "@/content/wommat";

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => {
    const n = Math.round(v);
    return n >= 1000 ? n.toLocaleString("fr-FR") : String(n);
  });

  useEffect(() => {
    if (inView) {
      const controls = animate(mv, to, { duration: 2, ease: "easeOut" });
      return controls.stop;
    }
  }, [inView, mv, to]);

  return (
    <span ref={ref} className="tabular-nums">
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

export function KeyNumbersSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-ink via-brand to-brand-ink py-10 text-white md:py-12">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(255,255,255,0.12),transparent_60%)]" />
      <div className="container-prose relative">
        <div className="mb-8 text-center">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
            Chiffres clés
          </span>
          <h2 className="mt-3 text-xl font-bold sm:text-2xl md:text-3xl">
            L'impact WOMMAT en chiffres.
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {KEY_NUMBERS.map((n, i) => (
            <motion.div
              key={n.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="rounded-xl border border-white/15 bg-white/5 p-4 backdrop-blur"
            >
              <div className="text-2xl font-bold tracking-tight sm:text-3xl">
                <Counter to={n.value} suffix={n.suffix} />
              </div>
              <p className="mt-1 text-xs text-white/75">{n.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
