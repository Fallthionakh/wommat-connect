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
  },
  {
    icon: Building2,
    title: "Sélectionnez la structure",
    desc: "Choisissez la structure de santé correspondante parmi les résultats.",
  },
  {
    icon: ChevronRight,
    title: "Appuyez sur « Accueil »",
    desc: "Ouvrez le canal d'accueil pour démarrer la discussion.",
  },
  {
    icon: Send,
    title: "Envoyez votre premier message",
    desc: "Décrivez votre besoin au secrétariat en quelques mots.",
  },
  {
    icon: MessageCircle,
    title: "Échangez en direct",
    desc: "Discutez avec la structure de santé choisie, sans déplacement.",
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
    <section id="comment" className="bg-surface py-20 md:py-28">
      <div className="container-prose">
        <SectionHeading
          eyebrow="Communication patient ↔ structure"
          title="Communiquez avec votre structure de santé en toute simplicité."
          subtitle="En quelques secondes, trouvez votre structure, ouvrez la discussion et échangez directement avec le bon interlocuteur."
        />

        <div className="grid items-center gap-12 lg:grid-cols-[auto_1fr]">
          {/* Phone mockup */}
          <div className="relative mx-auto w-full max-w-xs">
            <div className="relative aspect-[9/19] rounded-[2.5rem] bg-gradient-to-br from-brand-ink to-brand p-2.5 shadow-2xl shadow-brand/30">
              <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-background">
                {/* status bar */}
                <div className="flex items-center justify-between px-5 pt-3 text-[10px] font-medium text-foreground/70">
                  <span>9:41</span>
                  <span>WOMMAT</span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-x-0 top-9 bottom-0 px-4"
                  >
                    {i === 0 && <SearchScreen />}
                    {i === 1 && <ResultsScreen />}
                    {i === 2 && <ProfileScreen />}
                    {i === 3 && <ContactsScreen />}
                    {i === 4 && <ChatScreen />}
                  </motion.div>
                </AnimatePresence>

                {/* progress dots */}
                <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
                  {STEPS.map((_, j) => (
                    <span
                      key={j}
                      className={`h-1.5 rounded-full transition-all ${
                        j === i ? "w-6 bg-brand" : "w-1.5 bg-border"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Steps list */}
          <ol className="space-y-3">
            {STEPS.map((s, j) => (
              <li key={s.title}>
                <button
                  onClick={() => setI(j)}
                  className={`flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all ${
                    j === i
                      ? "border-brand bg-brand-soft shadow-md shadow-brand/10"
                      : "border-border bg-card hover:border-brand/30"
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-bold ${
                      j === i ? "bg-brand text-white" : "bg-muted text-brand"
                    }`}
                  >
                    {j + 1}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <s.icon className={`h-4 w-4 ${j === i ? "text-brand" : "text-muted-foreground"}`} />
                      <p className="text-sm font-semibold text-foreground">{s.title}</p>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{s.desc}</p>
                  </div>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* --- Screens --- */

function useTyped(target: string, speed = 120) {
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

function SearchScreen() {
  const typed = useTyped("barth", 140);
  const specs = [
    { icon: HeartPulse, label: "Cardio" },
    { icon: Brain, label: "Neuro" },
    { icon: Eye, label: "Ophtalmo" },
    { icon: Stethoscope, label: "Général" },
    { icon: Baby, label: "Pédiatrie" },
    { icon: Hospital, label: "Hôpital" },
  ];
  return (
    <div className="flex h-full flex-col">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Rechercher</p>
      <div className="mt-2 flex items-center gap-2 rounded-xl border-2 border-brand bg-card px-3 py-2 shadow-sm">
        <Search className="h-3.5 w-3.5 text-brand" />
        <span className="text-sm font-medium text-foreground">
          {typed}
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="ml-0.5 inline-block h-3 w-0.5 bg-brand align-middle"
          />
        </span>
      </div>
      <p className="mt-3 text-[10px] font-semibold text-muted-foreground">Spécialités</p>
      <div className="mt-2 grid grid-cols-3 gap-2 opacity-60">
        {specs.map((s) => (
          <div key={s.label} className="flex flex-col items-center gap-1 rounded-lg bg-muted p-2">
            <s.icon className="h-4 w-4 text-brand" />
            <span className="text-[8px] text-muted-foreground">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ResultsScreen() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2">
        <Search className="h-3.5 w-3.5 text-muted-foreground" />
        <span className="text-sm text-foreground">barth</span>
      </div>
      <p className="mt-3 text-[10px] font-semibold text-muted-foreground">Résultats</p>
      <motion.div
        initial={{ y: 12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mt-2 flex items-center gap-3 rounded-xl border-2 border-brand bg-brand-soft p-3 shadow-md"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand text-white">
          <Hospital className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-bold text-foreground">Hôpital Barthimée</p>
          <p className="text-[10px] text-muted-foreground">Thiès, Sénégal</p>
        </div>
        <ChevronRight className="h-4 w-4 text-brand" />
      </motion.div>
      <motion.div
        animate={{ y: [4, -4, 4] }}
        transition={{ duration: 1.4, repeat: Infinity }}
        className="mt-3 ml-auto text-2xl"
      >
        👆
      </motion.div>
    </div>
  );
}

function ProfileScreen() {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 border-b border-border pb-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-white">
          <Hospital className="h-4 w-4" />
        </div>
        <div>
          <p className="text-xs font-bold text-foreground">Hôpital Barthimée</p>
          <p className="text-[9px] text-muted-foreground">En ligne</p>
        </div>
      </div>
      <p className="mt-3 text-[10px] font-semibold text-muted-foreground">Canaux disponibles</p>
      <motion.button
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 1.2, repeat: Infinity }}
        className="mt-2 flex w-full items-center justify-between rounded-xl border-2 border-brand bg-brand-soft px-3 py-3 shadow-md"
      >
        <span className="flex items-center gap-2">
          <MessageCircle className="h-4 w-4 text-brand" />
          <span className="text-xs font-semibold text-foreground">Accueil</span>
        </span>
        <ChevronRight className="h-4 w-4 text-brand" />
      </motion.button>
      <div className="mt-2 flex w-full items-center justify-between rounded-xl border border-border bg-card px-3 py-3 opacity-60">
        <span className="flex items-center gap-2">
          <Stethoscope className="h-4 w-4 text-muted-foreground" />
          <span className="text-xs text-foreground">Consultations</span>
        </span>
        <ChevronRight className="h-4 w-4 text-muted-foreground" />
      </div>
    </div>
  );
}

function ContactsScreen() {
  return (
    <div className="flex h-full flex-col">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Accueil</p>
      <div className="mt-2 space-y-2">
        <div className="flex items-center gap-2 rounded-xl border border-border bg-card p-2.5">
          <div className="h-7 w-7 rounded-full bg-health/20" />
          <span className="text-[11px] font-medium text-foreground">186 — Secrétariat</span>
        </div>
        <motion.div
          animate={{ borderColor: ["hsl(var(--brand))", "hsl(var(--brand) / 0.4)", "hsl(var(--brand))"] }}
          transition={{ duration: 1.4, repeat: Infinity }}
          className="flex items-center gap-2 rounded-xl border-2 border-brand bg-brand-soft p-2.5 shadow-md"
        >
          <div className="h-7 w-7 rounded-full bg-brand/30" />
          <span className="text-[11px] font-bold text-foreground">196 — Accueil</span>
          <Send className="ml-auto h-3.5 w-3.5 text-brand" />
        </motion.div>
      </div>
      <motion.div
        animate={{ y: [4, -4, 4] }}
        transition={{ duration: 1.4, repeat: Infinity }}
        className="mt-3 self-end text-2xl"
      >
        👆
      </motion.div>
    </div>
  );
}

function ChatScreen() {
  const messages = [
    { from: "me", text: "Bonjour, je souhaite un RDV." },
    { from: "them", text: "Bonjour, quelle spécialité ?" },
    { from: "me", text: "Cardiologie svp." },
  ];
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 border-b border-border pb-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-white">
          <Hospital className="h-3.5 w-3.5" />
        </div>
        <p className="text-[11px] font-bold text-foreground">Accueil — Barthimée</p>
      </div>
      <div className="mt-2 flex-1 space-y-1.5 overflow-hidden">
        {messages.map((m, k) => (
          <motion.div
            key={k}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 + k * 0.45 }}
            className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-2.5 py-1.5 text-[10px] ${
                m.from === "me"
                  ? "rounded-br-sm bg-brand text-white"
                  : "rounded-bl-sm bg-muted text-foreground"
              }`}
            >
              {m.text}
              {m.from === "me" && <CheckCheck className="ml-1 inline h-2.5 w-2.5" />}
            </div>
          </motion.div>
        ))}
      </div>
      <div className="mt-2 flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5">
        <span className="flex-1 text-[10px] text-muted-foreground">Votre requête…</span>
        <Send className="h-3 w-3 text-brand" />
      </div>
    </div>
  );
}
