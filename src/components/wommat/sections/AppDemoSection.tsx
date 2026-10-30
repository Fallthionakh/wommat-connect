import { AppLogo } from "../Logo";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CalendarCheck, CreditCard, MessageSquareLock, Pill, Users, BellRing, UserPlus } from "lucide-react";
import { SectionHeading } from "../SectionHeading";

const SCREENS = [
  { icon: UserPlus, title: "Création de compte", desc: "Inscrivez-vous en 60 secondes." },
  { icon: CalendarCheck, title: "Prise de rendez-vous", desc: "Choisissez votre créneau." },
  { icon: Pill, title: "Pharmacie de garde", desc: "La plus proche, ouverte maintenant." },
  { icon: MessageSquareLock, title: "Chat sécurisé", desc: "Échangez avec votre structure." },
  { icon: Users, title: "File d'attente", desc: "Suivez votre position en direct." },
  { icon: CreditCard, title: "Paiement mobile", desc: "Mobile money ou carte." },
  { icon: BellRing, title: "Notifications", desc: "Rappels et alertes en temps réel." },
];

export function AppDemoSection() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % SCREENS.length), 3000);
    return () => clearInterval(t);
  }, []);

  const Active = SCREENS[i];

  return (
    <section id="demonstration" className="bg-surface py-8 md:py-11">
      <div className="container-prose">
        <SectionHeading
          eyebrow="Démonstration"
          title="Découvrez WOMMAT en action."
          subtitle="Sept écrans clés défilent automatiquement — un aperçu de l'expérience mobile."
        />

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative mx-auto w-full max-w-xs">
            <div className="relative aspect-[9/19] rounded-[2.5rem] bg-gradient-to-br from-brand-ink to-brand p-2.5 shadow-2xl shadow-brand/30">
              <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-background">
                <div className="absolute inset-x-0 top-5 z-10 flex justify-center"><AppLogo className="h-12 w-12 rounded-full" /></div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={Active.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                    className="flex h-full flex-col items-center justify-center p-6 text-center"
                  >
                    <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-brand to-brand-ink text-white shadow-xl shadow-brand/30">
                      <Active.icon className="h-10 w-10" />
                    </div>
                    <h3 className="mt-6 text-lg font-bold text-foreground">{Active.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{Active.desc}</p>
                    <div className="mt-8 flex gap-1.5">
                      {SCREENS.map((_, j) => (
                        <span
                          key={j}
                          className={`h-1.5 rounded-full transition-all ${
                            j === i ? "w-6 bg-brand" : "w-1.5 bg-border"
                          }`}
                        />
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {SCREENS.map((s, j) => (
              <button
                key={s.title}
                onClick={() => setI(j)}
                className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-all ${
                  j === i
                    ? "border-brand bg-brand-soft shadow-md shadow-brand/10"
                    : "border-border bg-card hover:border-brand/30"
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    j === i ? "bg-brand text-white" : "bg-muted text-brand"
                  }`}
                >
                  <s.icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground">{s.title}</p>
                  <p className="text-xs text-muted-foreground">{s.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
