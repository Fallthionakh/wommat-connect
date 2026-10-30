import { AppLogo } from "../Logo";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  Building2,
  MessageCircle,
  Send,
  CheckCheck,
  ChevronRight,
  Hospital,
  Stethoscope,
  HeartPulse,
  Eye,
  Brain,
  Baby,
} from "lucide-react";
import { SectionHeading } from "../SectionHeading";

const STEPS = [
  {
    icon: Search,
    title: "Tapez le nom de la structure",
    desc: "Saisissez les premières lettres dans la barre de recherche (ex : Barthimée).",
    gradient: "from-sky-500 to-blue-600",
    soft: "bg-sky-50 text-sky-600",
  },
  {
    icon: Building2,
    title: "Sélectionnez la structure",
    desc: "Choisissez la structure de santé correspondante parmi les résultats.",
    gradient: "from-violet-500 to-indigo-600",
    soft: "bg-violet-50 text-violet-600",
  },
  {
    icon: ChevronRight,
    title: "Appuyez sur « Accueil »",
    desc: "Ouvrez le canal d'accueil pour démarrer la discussion.",
    gradient: "from-emerald-500 to-teal-600",
    soft: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: Send,
    title: "Envoyez votre premier message",
    desc: "Décrivez votre besoin au secrétariat en quelques mots.",
    gradient: "from-orange-500 to-amber-600",
    soft: "bg-orange-50 text-orange-600",
  },
  {
    icon: MessageCircle,
    title: "Échangez en direct",
    desc: "Discutez avec la structure de santé choisie, sans déplacement.",
    gradient: "from-pink-500 to-rose-600",
    soft: "bg-pink-50 text-pink-600",
  },
] as const;

const STEP_DURATION = 3200;

export function SearchStructureFlow() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % STEPS.length), STEP_DURATION);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="comment" className="bg-surface py-8 md:py-11">
      <div className="container-prose">
        <SectionHeading
          eyebrow="Communication patient ↔ structure"
          title="Communiquez avec votre structure de santé en toute simplicité."
          subtitle="En quelques secondes, trouvez votre structure, ouvrez la discussion et échangez directement avec le bon interlocuteur."
        />

        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Phone mockup */}
          <div className="relative mx-auto w-full max-w-xs">
            <div className="relative aspect-[9/19] rounded-[2.5rem] bg-gradient-to-br from-brand-ink to-brand p-2.5 shadow-2xl shadow-brand/30">
              <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-background">
                <div className="absolute inset-x-0 top-5 z-10 flex justify-center"><AppLogo className="h-12 w-12 rounded-full" /></div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                    className="flex h-full flex-col items-center justify-center p-6 text-center"
                  >
                    {i === 0 && <SearchScreen gradient={STEPS[0].gradient} />}
                    {i === 1 && <ResultsScreen gradient={STEPS[1].gradient} />}
                    {i === 2 && <ProfileScreen gradient={STEPS[2].gradient} />}
                    {i === 3 && <ContactsScreen gradient={STEPS[3].gradient} />}
                    {i === 4 && <ChatScreen gradient={STEPS[4].gradient} />}

                    <div className="mt-8 flex gap-1.5">
                      {STEPS.map((s, j) => (
                        <span
                          key={j}
                          className={`h-1.5 rounded-full transition-all ${
                            j === i ? `w-6 bg-gradient-to-r ${s.gradient}` : "w-1.5 bg-border"
                          }`}
                        />
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Steps list */}
          <div className="space-y-3">
            {STEPS.map((s, j) => (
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
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-sm transition-all ${
                    j === i
                      ? `bg-gradient-to-br ${s.gradient} text-white shadow-md`
                      : s.soft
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

/* --- Screens (centered card style like AppDemoSection) --- */

function ScreenIcon({ children, gradient }: { children: React.ReactNode; gradient: string }) {
  return (
    <div className={`flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br ${gradient} text-white shadow-xl`}>
      {children}
    </div>
  );
}

function useTyped(target: string, speed = 140) {
  const [text, setText] = useState("");
  useEffect(() => {
    setText("");
    let n = 0;
    const t = setInterval(() => {
      n += 1;
      setText(target.slice(0, n));
      if (n >= target.length) clearInterval(t);
    }, speed);
    return () => clearInterval(t);
  }, [target, speed]);
  return text;
}

function SearchScreen({ gradient }: { gradient: string }) {
  const typed = useTyped("barth");
  return (
    <>
      <ScreenIcon gradient={gradient}>
        <Search className="h-10 w-10" />
      </ScreenIcon>
      <h3 className="mt-6 text-lg font-bold text-foreground">Rechercher</h3>
      <div className="mt-4 flex w-full items-center gap-2 rounded-xl border-2 border-sky-500 bg-card px-3 py-2 shadow-sm">
        <Search className="h-3.5 w-3.5 text-sky-600" />
        <span className="text-sm font-medium text-foreground">
          {typed}
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="ml-0.5 inline-block h-3 w-0.5 bg-sky-600 align-middle"
          />
        </span>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">Tapez le nom de la structure</p>
    </>
  );
}

function ResultsScreen({ gradient }: { gradient: string }) {
  return (
    <>
      <ScreenIcon gradient={gradient}>
        <Hospital className="h-10 w-10" />
      </ScreenIcon>
      <h3 className="mt-6 text-lg font-bold text-foreground">Hôpital Barthimée</h3>
      <p className="mt-1 text-xs text-muted-foreground">Thiès, Sénégal</p>
      <motion.div
        initial={{ y: 12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mt-4 flex w-full items-center gap-3 rounded-xl border-2 border-violet-500 bg-violet-50 p-3 shadow-md"
      >
        <div className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${gradient} text-white`}>
          <Hospital className="h-4 w-4" />
        </div>
        <span className="text-xs font-bold text-foreground">Sélectionner</span>
        <ChevronRight className="ml-auto h-4 w-4 text-violet-600" />
      </motion.div>
    </>
  );
}

function ProfileScreen({ gradient }: { gradient: string }) {
  return (
    <>
      <ScreenIcon gradient={gradient}>
        <Building2 className="h-10 w-10" />
      </ScreenIcon>
      <h3 className="mt-6 text-lg font-bold text-foreground">Canaux disponibles</h3>
      <motion.button
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 1.2, repeat: Infinity }}
        className="mt-4 flex w-full items-center justify-between rounded-xl border-2 border-emerald-500 bg-emerald-50 px-3 py-3 shadow-md"
      >
        <span className="flex items-center gap-2">
          <MessageCircle className="h-4 w-4 text-emerald-600" />
          <span className="text-xs font-semibold text-foreground">Accueil</span>
        </span>
        <ChevronRight className="h-4 w-4 text-emerald-600" />
      </motion.button>
      <div className="mt-2 flex w-full items-center justify-between rounded-xl border border-border bg-card px-3 py-3 opacity-60">
        <span className="flex items-center gap-2">
          <Stethoscope className="h-4 w-4 text-muted-foreground" />
          <span className="text-xs text-foreground">Consultations</span>
        </span>
        <ChevronRight className="h-4 w-4 text-muted-foreground" />
      </div>
    </>
  );
}

function ContactsScreen({ gradient }: { gradient: string }) {
  return (
    <>
      <ScreenIcon gradient={gradient}>
        <Send className="h-10 w-10" />
      </ScreenIcon>
      <h3 className="mt-6 text-lg font-bold text-foreground">Accueil</h3>
      <div className="mt-4 w-full space-y-2">
        <div className="flex items-center gap-2 rounded-xl border border-border bg-card p-2.5">
          <div className="h-7 w-7 rounded-full bg-amber-200" />
          <span className="text-[11px] font-medium text-foreground">186 — Secrétariat</span>
        </div>
        <motion.div
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 1.4, repeat: Infinity }}
          className="flex items-center gap-2 rounded-xl border-2 border-orange-500 bg-orange-50 p-2.5 shadow-md"
        >
          <div className={`h-7 w-7 rounded-full bg-gradient-to-br ${gradient}`} />
          <span className="text-[11px] font-bold text-foreground">196 — Accueil</span>
          <Send className="ml-auto h-3.5 w-3.5 text-orange-600" />
        </motion.div>
      </div>
    </>
  );
}

function ChatScreen({ gradient }: { gradient: string }) {
  const messages = [
    { from: "me", text: "Bonjour, je souhaite un RDV." },
    { from: "them", text: "Bonjour, quelle spécialité ?" },
    { from: "me", text: "Cardiologie svp." },
  ];
  return (
    <>
      <ScreenIcon gradient={gradient}>
        <MessageCircle className="h-10 w-10" />
      </ScreenIcon>
      <h3 className="mt-6 text-lg font-bold text-foreground">Échange en direct</h3>
      <div className="mt-4 w-full space-y-1.5 text-left">
        {messages.map((m, k) => (
          <motion.div
            key={k}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + k * 0.4 }}
            className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-2.5 py-1.5 text-[10px] ${
                m.from === "me"
                  ? `rounded-br-sm bg-gradient-to-br ${gradient} text-white`
                  : "rounded-bl-sm bg-muted text-foreground"
              }`}
            >
              {m.text}
              {m.from === "me" && <CheckCheck className="ml-1 inline h-2.5 w-2.5" />}
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );
}
