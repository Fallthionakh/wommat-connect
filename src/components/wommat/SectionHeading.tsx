import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "center" | "left";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`mb-10 max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {eyebrow && (
        <motion.span
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 220, damping: 16 }}
          className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-brand via-sky-500 to-health px-4 py-1.5 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-brand/40 ring-1 ring-white/30 ${align === "center" ? "" : ""}`}
        >
          <motion.span
            aria-hidden
            className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent"
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", repeatDelay: 1.2 }}
          />
          <motion.span
            aria-hidden
            animate={{ rotate: [0, 20, -10, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <Sparkles className="h-3.5 w-3.5" />
          </motion.span>
          <span className="relative">{eyebrow}</span>
        </motion.span>
      )}
      <h2 className="mt-3 text-xl font-semibold tracking-tight text-foreground sm:text-2xl md:text-[1.65rem]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-sm text-muted-foreground sm:text-base">{subtitle}</p>
      )}
    </motion.div>
  );
}
