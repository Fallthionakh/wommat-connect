import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Car, Clock3, HelpCircle, CalendarOff, RefreshCw, StoreIcon } from "lucide-react";
import { SectionHeading } from "../SectionHeading";
import logoAsset from "@/assets/wommat-logo-glow.png.asset.json";

type Palette = {
  /** tailwind gradient classes for the active icon pill */
  pill: string;
  /** stroke/fill css var fallback for SVG accents */
  primary: string;
  secondary: string;
  /** chip + border tint for the active list item */
  chipBg: string;
  chipText: string;
  chipBorder: string;
  dot: string;
};

const PALETTES = {
  red: {
    pill: "from-red-500 to-orange-500",
    primary: "#ef4444",
    secondary: "#f97316",
    chipBg: "bg-red-50",
    chipText: "text-red-600",
    chipBorder: "border-red-300",
    dot: "bg-red-500",
  },
  orange: {
    pill: "from-orange-500 to-amber-500",
    primary: "#f97316",
    secondary: "#f59e0b",
    chipBg: "bg-orange-50",
    chipText: "text-orange-600",
    chipBorder: "border-orange-300",
    dot: "bg-orange-500",
  },
  blue: {
    pill: "from-blue-500 to-cyan-500",
    primary: "#3b82f6",
    secondary: "#06b6d4",
    chipBg: "bg-blue-50",
    chipText: "text-blue-600",
    chipBorder: "border-blue-300",
    dot: "bg-blue-500",
  },
  green: {
    pill: "from-emerald-500 to-teal-500",
    primary: "#10b981",
    secondary: "#14b8a6",
    chipBg: "bg-emerald-50",
    chipText: "text-emerald-600",
    chipBorder: "border-emerald-300",
    dot: "bg-emerald-500",
  },
} satisfies Record<string, Palette>;

const SCENES = [
  {
    icon: Car,
    title: "Déplacements inutiles",
    desc: "Trajets répétés pour un simple rendez-vous ou résultat.",
    Illustration: TripsScene,
    palette: PALETTES.red,
  },
  {
    icon: Clock3,
    title: "Longues files d'attente",
    desc: "Des heures perdues en salle d'attente sans visibilité.",
    Illustration: QueueScene,
    palette: PALETTES.orange,
  },
  {
    icon: HelpCircle,
    title: "Manque d'informations",
    desc: "Difficile de savoir où aller, quand, et comment.",
    Illustration: InfoScene,
    palette: PALETTES.blue,
  },
  {
    icon: CalendarOff,
    title: "Reports de rendez-vous",
    desc: "Annulations de dernière minute non communiquées.",
    Illustration: CancelScene,
    palette: PALETTES.red,
  },
  {
    icon: RefreshCw,
    title: "Examens à refaire",
    desc: "Résultats égarés, examens dupliqués inutilement.",
    Illustration: ExamScene,
    palette: PALETTES.green,
  },
  {
    icon: StoreIcon,
    title: "Pharmacie introuvable",
    desc: "Pharmacie de garde et médicaments difficiles à localiser.",
    Illustration: PharmacyScene,
    palette: PALETTES.orange,
  },
] as const;

export function PainPointsSection() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % SCENES.length), 3800);
    return () => clearInterval(t);
  }, []);

  const Active = SCENES[i];
  const p = Active.palette;

  return (
    <section id="pourquoi" className="py-20 md:py-28">
      <div className="container-prose">
        <SectionHeading
          eyebrow="Pourquoi WOMMAT"
          title="Le parcours de soins, aujourd'hui, est trop complexe."
          subtitle="Patients comme structures de santé font face aux mêmes obstacles. Nous les éliminons un par un."
        />

        <div className="grid items-center gap-10 lg:grid-cols-2">
          {/* Animated illustration stage */}
          <div className="relative">
            <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-surface via-background to-muted/40 shadow-xl">
              {/* soft grid bg */}
              <div
                className="absolute inset-0 opacity-[0.05]"
                style={{
                  backgroundImage:
                    "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
                  backgroundSize: "28px 28px",
                }}
              />

              {/* neutral WOMMAT logo watermark, corner */}
              <img
                src={logoAsset.url}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-4 h-7 w-auto opacity-25 mix-blend-luminosity grayscale"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={Active.title}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="absolute inset-0 flex flex-col items-center justify-center p-8"
                >
                  <Active.Illustration primary={p.primary} secondary={p.secondary} />
                  <div
                    className={`mt-6 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${p.chipBg} ${p.chipText} ${p.chipBorder}`}
                  >
                    <Active.icon className="h-3.5 w-3.5" />
                    {Active.title}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* progress dots */}
              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
                {SCENES.map((s, j) => (
                  <button
                    key={j}
                    onClick={() => setI(j)}
                    aria-label={`Voir ${s.title}`}
                    className={`h-1.5 rounded-full transition-all ${
                      j === i ? `w-6 ${s.palette.dot}` : "w-1.5 bg-border hover:bg-foreground/30"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Pain points list */}
          <div className="space-y-3">
            {SCENES.map((s, j) => {
              const active = j === i;
              return (
                <motion.button
                  key={s.title}
                  onClick={() => setI(j)}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.35, delay: j * 0.05 }}
                  className={`flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all ${
                    active
                      ? `${s.palette.chipBorder} ${s.palette.chipBg} shadow-md`
                      : "border-border bg-card hover:border-foreground/20"
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-sm transition-all bg-gradient-to-br ${s.palette.pill} ${
                      active ? "scale-105" : "opacity-90"
                    }`}
                  >
                    <s.icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground">{s.title}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{s.desc}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============== Illustrations ============== */

type SceneProps = { primary: string; secondary: string };

function Stage({ children }: { children: React.ReactNode }) {
  return <div className="relative flex h-56 w-full items-center justify-center sm:h-64">{children}</div>;
}

function gradId(suffix: string) {
  return `grad-${suffix}`;
}

function GradDef({ id, from, to }: { id: string; from: string; to: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor={from} />
        <stop offset="100%" stopColor={to} />
      </linearGradient>
    </defs>
  );
}

function TripsScene({ primary, secondary }: SceneProps) {
  const g = gradId("trips");
  return (
    <Stage>
      <svg viewBox="0 0 320 180" className="h-full w-auto">
        <GradDef id={g} from={primary} to={secondary} />
        {/* home */}
        <g transform="translate(20,90)">
          <rect x="0" y="20" width="50" height="40" rx="4" fill={`url(#${g})`} opacity="0.2" />
          <polygon points="-5,20 25,-2 55,20" fill={`url(#${g})`} />
          <rect x="18" y="35" width="14" height="25" className="fill-background" />
        </g>
        {/* hospital */}
        <g transform="translate(250,80)">
          <rect x="0" y="20" width="60" height="50" rx="4" fill={`url(#${g})`} opacity="0.2" />
          <rect x="25" y="30" width="10" height="30" fill={`url(#${g})`} />
          <rect x="20" y="35" width="20" height="10" fill={`url(#${g})`} />
        </g>
        <line x1="80" y1="140" x2="245" y2="140" className="stroke-border" strokeWidth="3" strokeDasharray="6 6" />
        <motion.g
          animate={{ x: [0, 160, 160, 0, 0], rotateY: [0, 0, 180, 180, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
          style={{ originX: "20px" }}
        >
          <g transform="translate(80,118)">
            <rect x="0" y="6" width="40" height="14" rx="3" fill={`url(#${g})`} />
            <rect x="6" y="0" width="22" height="10" rx="2" fill={primary} />
            <circle cx="10" cy="22" r="4" className="fill-foreground" />
            <circle cx="30" cy="22" r="4" className="fill-foreground" />
          </g>
        </motion.g>
        <motion.text
          x="160"
          y="40"
          textAnchor="middle"
          fill={primary}
          className="text-[14px] font-bold"
          animate={{ opacity: [0, 1, 1, 0] }}
          transition={{ duration: 3.6, repeat: Infinity }}
        >
          × 4 trajets !
        </motion.text>
      </svg>
    </Stage>
  );
}

function QueueScene({ primary, secondary }: SceneProps) {
  const g = gradId("queue");
  const people = [0, 1, 2, 3, 4];
  return (
    <Stage>
      <svg viewBox="0 0 320 180" className="h-full w-auto">
        <GradDef id={g} from={primary} to={secondary} />
        <rect x="240" y="80" width="70" height="60" rx="4" fill={`url(#${g})`} opacity="0.2" />
        <rect x="240" y="80" width="70" height="14" fill={`url(#${g})`} />
        <g transform="translate(275,40)">
          <circle r="22" className="fill-background" stroke={primary} strokeWidth="3" />
          <motion.line
            x1="0"
            y1="0"
            x2="0"
            y2="-14"
            stroke={primary}
            strokeWidth="3"
            strokeLinecap="round"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
          <line x1="0" y1="0" x2="8" y2="0" className="stroke-foreground" strokeWidth="2" strokeLinecap="round" />
        </g>
        {people.map((pIdx) => (
          <motion.g
            key={pIdx}
            animate={{ x: [0, -8, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, delay: pIdx * 0.15, ease: "easeInOut" }}
          >
            <g transform={`translate(${30 + pIdx * 40},100)`}>
              <circle cx="15" cy="10" r="9" fill={secondary} />
              <rect x="4" y="20" width="22" height="30" rx="6" fill={`url(#${g})`} />
            </g>
          </motion.g>
        ))}
        <motion.text
          x="40"
          y="80"
          className="text-[16px] font-bold"
          fill={primary}
          animate={{ opacity: [0.3, 1, 0.3], y: [80, 70, 80] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          z z z
        </motion.text>
      </svg>
    </Stage>
  );
}

function InfoScene({ primary, secondary }: SceneProps) {
  const g = gradId("info");
  return (
    <Stage>
      <svg viewBox="0 0 320 180" className="h-full w-auto">
        <GradDef id={g} from={primary} to={secondary} />
        <line x1="160" y1="170" x2="160" y2="80" className="stroke-foreground" strokeWidth="3" />
        <g>
          <rect x="60" y="60" width="80" height="22" rx="3" fill={`url(#${g})`} />
          <text x="100" y="76" textAnchor="middle" className="fill-white text-[12px] font-bold">Hôpital ?</text>
        </g>
        <g>
          <rect x="180" y="90" width="90" height="22" rx="3" fill={secondary} />
          <text x="225" y="106" textAnchor="middle" className="fill-white text-[12px] font-bold">Labo ?</text>
        </g>
        <g>
          <rect x="70" y="120" width="80" height="22" rx="3" fill={primary} />
          <text x="110" y="136" textAnchor="middle" className="fill-white text-[12px] font-bold">Pharmacie ?</text>
        </g>
        {[0, 1, 2].map((k) => (
          <motion.text
            key={k}
            x={40 + k * 110}
            y={40}
            fill={primary}
            className="text-[28px] font-black"
            animate={{ y: [40, 28, 40], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.8, repeat: Infinity, delay: k * 0.3 }}
          >
            ?
          </motion.text>
        ))}
      </svg>
    </Stage>
  );
}

function CancelScene({ primary, secondary }: SceneProps) {
  const g = gradId("cancel");
  return (
    <Stage>
      <svg viewBox="0 0 320 180" className="h-full w-auto">
        <GradDef id={g} from={primary} to={secondary} />
        <g transform="translate(90,30)">
          <rect width="140" height="120" rx="8" className="fill-background stroke-border" strokeWidth="2" />
          <rect width="140" height="24" rx="8" fill={`url(#${g})`} />
          <rect y="14" width="140" height="10" fill={`url(#${g})`} />
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={6 + c * 26}
                y={32 + r * 20}
                width="22"
                height="16"
                rx="2"
                className="fill-muted"
              />
            )),
          )}
          <motion.g
            animate={{ rotate: [0, -6, 6, -6, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 0.8 }}
            style={{ originX: "75px", originY: "60px" }}
          >
            <rect x="58" y="52" width="22" height="16" rx="2" fill={primary} />
            <line x1="60" y1="54" x2="78" y2="66" className="stroke-white" strokeWidth="2.5" />
            <line x1="78" y1="54" x2="60" y2="66" className="stroke-white" strokeWidth="2.5" />
          </motion.g>
        </g>
        <motion.g
          animate={{ scale: [0, 1.1, 1], opacity: [0, 1, 1] }}
          transition={{ duration: 2.4, repeat: Infinity, times: [0, 0.5, 1] }}
          style={{ originX: "160px", originY: "150px" }}
        >
          <rect
            x="110"
            y="138"
            width="100"
            height="26"
            rx="4"
            fill="none"
            stroke={primary}
            strokeWidth="3"
            transform="rotate(-8 160 151)"
          />
          <text
            x="160"
            y="156"
            textAnchor="middle"
            fill={primary}
            className="text-[14px] font-black"
            transform="rotate(-8 160 151)"
          >
            ANNULÉ
          </text>
        </motion.g>
      </svg>
    </Stage>
  );
}

function ExamScene({ primary, secondary }: SceneProps) {
  const g = gradId("exam");
  return (
    <Stage>
      <svg viewBox="0 0 320 180" className="h-full w-auto">
        <GradDef id={g} from={primary} to={secondary} />
        {[0, 1].map((k) => (
          <motion.g
            key={k}
            initial={false}
            animate={{ x: [0, k === 0 ? -20 : 20, 0], opacity: [1, 1, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, delay: k * 0.2 }}
          >
            <g transform={`translate(${110 + k * 40},40)`}>
              <rect width="80" height="100" rx="6" className="fill-background stroke-border" strokeWidth="2" />
              <rect x="10" y="14" width="60" height="6" rx="2" fill={`url(#${g})`} />
              <rect x="10" y="28" width="40" height="4" rx="2" className="fill-muted" />
              <rect x="10" y="38" width="50" height="4" rx="2" className="fill-muted" />
              <rect x="10" y="48" width="35" height="4" rx="2" className="fill-muted" />
              <g transform="translate(40,75)">
                <circle r="14" fill={secondary} fillOpacity="0.15" stroke={secondary} strokeWidth="2" />
                <path d="M-6 0 L-1 5 L6 -4" fill="none" stroke={secondary} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            </g>
          </motion.g>
        ))}
        <motion.g
          transform="translate(160,30)"
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          style={{ originX: "0px", originY: "0px" }}
        >
          <circle r="16" fill={`url(#${g})`} />
          <path d="M-6 -2 A6 6 0 1 1 -6 2" fill="none" className="stroke-white" strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="-9,-5 -3,-5 -6,-10" className="fill-white" />
        </motion.g>
      </svg>
    </Stage>
  );
}

function PharmacyScene({ primary, secondary }: SceneProps) {
  const g = gradId("pharma");
  return (
    <Stage>
      <svg viewBox="0 0 320 180" className="h-full w-auto">
        <GradDef id={g} from={primary} to={secondary} />
        <rect x="20" y="20" width="280" height="140" rx="8" className="fill-surface stroke-border" strokeWidth="2" />
        <path d="M20 90 L300 90" className="stroke-border" strokeWidth="3" />
        <path d="M160 20 L160 160" className="stroke-border" strokeWidth="3" />
        <path d="M70 20 L70 160" className="stroke-border" strokeWidth="2" strokeDasharray="4 4" />
        <path d="M240 20 L240 160" className="stroke-border" strokeWidth="2" strokeDasharray="4 4" />
        {[
          { x: 50, y: 50 },
          { x: 220, y: 60 },
          { x: 90, y: 130 },
        ].map((p2, k) => (
          <g key={k} transform={`translate(${p2.x},${p2.y})`}>
            <circle r="12" className="fill-muted stroke-border" strokeWidth="2" />
            <line x1="-5" y1="-5" x2="5" y2="5" stroke="#ef4444" strokeWidth="2" />
            <line x1="5" y1="-5" x2="-5" y2="5" stroke="#ef4444" strokeWidth="2" />
          </g>
        ))}
        <motion.g
          animate={{ x: [0, 80, 40, 120, 0], y: [0, 20, 60, 30, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <g transform="translate(160,90)">
            <motion.circle
              r="22"
              fill={primary}
              fillOpacity="0.2"
              animate={{ scale: [1, 1.6, 1], opacity: [0.6, 0, 0.6] }}
              transition={{ duration: 1.6, repeat: Infinity }}
            />
            <path
              d="M0 -18 C-10 -18 -14 -8 -14 -2 C-14 8 0 18 0 18 C0 18 14 8 14 -2 C14 -8 10 -18 0 -18 Z"
              fill={`url(#${g})`}
            />
            <circle r="5" cy="-4" className="fill-white" />
          </g>
        </motion.g>
      </svg>
    </Stage>
  );
}
