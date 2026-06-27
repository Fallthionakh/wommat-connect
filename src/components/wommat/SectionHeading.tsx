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
      className={`mb-4 max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {eyebrow && (
        <motion.span
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 220, damping: 16 }}
          className={`group relative inline-flex items-center gap-1.5 overflow-hidden rounded-full bg-gradient-to-r from-brand via-sky-500 to-health px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-md shadow-brand/40 ring-1 ring-white/30`}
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
            <Sparkles className="h-3 w-3" />
          </motion.span>
          <span className="relative">{eyebrow}</span>
        </motion.span>
      )}
      <h2 className="mt-2 text-base font-semibold tracking-tight text-foreground sm:text-lg md:text-xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-1.5 text-xs text-muted-foreground sm:text-sm">{subtitle}</p>
      )}
    </motion.div>
  );
}
