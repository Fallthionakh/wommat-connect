import { Hospital, Stethoscope, ScanLine, FlaskConical, GraduationCap, Pill, Building2 } from "lucide-react";
import { PARTNERS } from "@/content/wommat";
import { SectionHeading } from "../SectionHeading";
import barthymeeLogo from "@/assets/partners/barthymee.jpeg.asset.json";
import bioahwaLogo from "@/assets/partners/bioahwa.png.asset.json";
import iupLogo from "@/assets/partners/iup-sante.png.asset.json";

const LOGOS: { match: (n: string) => boolean; src: string; alt: string }[] = [
  { match: (n) => n.toLowerCase().includes("barthym"), src: barthymeeLogo.url, alt: "Hôpital Barthymée" },
  { match: (n) => n.toLowerCase().includes("bioahwa"), src: bioahwaLogo.url, alt: "BIO AHWA du Rail" },
  { match: (n) => n.toLowerCase().includes("iup"), src: iupLogo.url, alt: "IUP Santé" },
];

type Kind = "hopital" | "clinique" | "imagerie" | "labo" | "institut" | "pharmacie" | "autre";

function classify(name: string): Kind {
  const n = name.toLowerCase();
  if (n.includes("imagerie")) return "imagerie";
  if (n.includes("labo") || n.includes("bioah")) return "labo";
  if (n.includes("pharmacie")) return "pharmacie";
  if (n.includes("institut") || n.includes("iup")) return "institut";
  if (n.includes("clinique")) return "clinique";
  if (n.includes("hôpital") || n.includes("hopital")) return "hopital";
  return "autre";
}

const STYLES: Record<Kind, { icon: typeof Hospital; from: string; to: string; ring: string; bg: string }> = {
  hopital:   { icon: Hospital,      from: "from-sky-500",     to: "to-blue-600",      ring: "ring-sky-200",     bg: "from-sky-50 to-blue-50" },
  clinique:  { icon: Stethoscope,   from: "from-emerald-500", to: "to-teal-600",      ring: "ring-emerald-200", bg: "from-emerald-50 to-teal-50" },
  imagerie:  { icon: ScanLine,      from: "from-violet-500",  to: "to-indigo-600",    ring: "ring-violet-200",  bg: "from-violet-50 to-indigo-50" },
  labo:      { icon: FlaskConical,  from: "from-fuchsia-500", to: "to-pink-600",      ring: "ring-fuchsia-200", bg: "from-fuchsia-50 to-pink-50" },
  institut:  { icon: GraduationCap, from: "from-amber-500",   to: "to-orange-600",    ring: "ring-amber-200",   bg: "from-amber-50 to-orange-50" },
  pharmacie: { icon: Pill,          from: "from-rose-500",    to: "to-red-600",       ring: "ring-rose-200",    bg: "from-rose-50 to-red-50" },
  autre:     { icon: Building2,     from: "from-slate-500",   to: "to-slate-700",     ring: "ring-slate-200",   bg: "from-slate-50 to-slate-100" },
};

export function PartnersCarousel() {
  const items = [...PARTNERS, ...PARTNERS];
  return (
    <section className="border-y border-border bg-background py-16">
      <div className="container-prose">
        <SectionHeading
          eyebrow="Partenaires"
          title="Un écosystème de confiance."
          subtitle="Hôpitaux, cliniques, laboratoires, centres d'imagerie, pharmacies et institutions de formation."
        />
      </div>

      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
        <div className="flex w-max animate-marquee gap-4 py-2">
          {items.map((p, i) => {
            const s = STYLES[classify(p)];
            const Icon = s.icon;
            const logo = LOGOS.find((l) => l.match(p));
            return (
              <div
                key={`${p}-${i}`}
                className={`group flex h-20 w-72 shrink-0 items-center gap-3 rounded-2xl border border-border bg-gradient-to-br ${s.bg} px-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md`}
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${s.from} ${s.to} text-white shadow-md ring-4 ${s.ring} transition-transform group-hover:scale-110`}
                >
                  <Icon className="h-6 w-6" strokeWidth={2.2} />
                </div>
                <span className="flex-1 text-sm font-semibold leading-tight text-foreground">{p}</span>
                {logo && (
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    loading="lazy"
                    className="h-10 w-10 shrink-0 rounded-lg bg-white object-contain p-1 shadow-sm ring-1 ring-border"
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
