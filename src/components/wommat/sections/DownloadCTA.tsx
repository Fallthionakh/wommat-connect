import { motion } from "motion/react";
import { Apple, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { APP_STORE_URL, PLAY_STORE_URL, handleDownloadClick } from "@/lib/store-links";

export function DownloadCTA() {
  return (
    <section id="telecharger" className="py-8 md:py-11">
      <div className="container-prose">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-brand-ink p-8 text-white shadow-2xl shadow-brand/30 md:p-14"
        >
          <div aria-hidden className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="relative grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">
                Téléchargez WOMMAT.<br />Reprenez le contrôle.
              </h2>
              <p className="mt-4 max-w-xl text-white/80">
                Gratuit, sécurisé, conçu au Sénégal. Disponible sur iOS et Android.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild size="lg" variant="secondary" className="h-12 rounded-full px-6 text-sm text-foreground">
                  <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer"><PlayCircle className="mr-2 h-4 w-4" /> Google Play</a>
                </Button>
                <Button asChild size="lg" variant="secondary" className="h-12 rounded-full px-6 text-sm text-foreground">
                  <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer"><Apple className="mr-2 h-4 w-4" /> App Store</a>
                </Button>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="ml-auto flex h-40 w-40 items-center justify-center rounded-3xl bg-white/10 backdrop-blur">
                <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
                  <rect x="10" y="10" width="100" height="100" rx="20" fill="white" fillOpacity="0.95" />
                  {Array.from({ length: 6 }).map((_, r) =>
                    Array.from({ length: 6 }).map((_, c) => (
                      <rect
                        key={`${r}-${c}`}
                        x={20 + c * 13}
                        y={20 + r * 13}
                        width="10"
                        height="10"
                        rx="1.5"
                        fill={(r + c) % 2 === 0 ? "oklch(0.30 0.15 260)" : "transparent"}
                      />
                    ))
                  )}
                </svg>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
