import { PARTNERS } from "@/content/wommat";
import { SectionHeading } from "../SectionHeading";

export function PartnersCarousel() {
  const items = [...PARTNERS, ...PARTNERS]; // duplicate for seamless loop
  return (
    <section className="border-y border-border bg-background py-16">
      <div className="container-prose">
        <SectionHeading
          eyebrow="Partenaires"
          title="Un écosystème de confiance."
          subtitle="Hôpitaux, cliniques, laboratoires, pharmacies, assurances et institutions publiques."
        />
      </div>

      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
        <div className="flex w-max animate-marquee gap-4">
          {items.map((p, i) => (
            <div
              key={`${p}-${i}`}
              className="flex h-16 w-64 shrink-0 items-center justify-center rounded-xl border border-border bg-card px-4 text-center text-sm font-semibold text-muted-foreground"
            >
              {p}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
