import { useState } from "react";
import { z } from "zod";
import { motion } from "motion/react";
import { Facebook, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { WhatsAppIcon } from "../WhatsAppIcon";
import { WHATSAPP_CONSEILLER_URL } from "@/lib/whatsapp";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { SectionHeading } from "../SectionHeading";

const schema = z.object({
  prenom: z.string().trim().min(1, "Prénom requis").max(80),
  nom: z.string().trim().min(1, "Nom requis").max(80),
  email: z.string().trim().email("Email invalide").max(255),
  telephone: z.string().trim().min(6, "Téléphone invalide").max(30),
  message: z.string().trim().min(10, "Message trop court").max(2000),
});

export function ContactSection() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd) as Record<string, string>;
    const r = schema.safeParse(data);
    if (!r.success) {
      const next: Record<string, string> = {};
      for (const issue of r.error.issues) {
        if (issue.path[0]) next[String(issue.path[0])] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setSubmitting(true);
    const subject = `Nouveau message WOMMAT — ${r.data.prenom} ${r.data.nom}`;
    const body = `Prénom: ${r.data.prenom}\nNom: ${r.data.nom}\nEmail: ${r.data.email}\nTéléphone: ${r.data.telephone}\n\nMessage:\n${r.data.message}`;
    window.location.href = `mailto:wommatsn@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Votre client mail s'ouvre — envoyez le message pour finaliser.");
      (e.target as HTMLFormElement).reset();
    }, 500);
  }

  return (
    <section id="contact" className="bg-surface py-8 md:py-11">
      <div className="container-prose">
        <SectionHeading
          eyebrow="Contact"
          title="Parlons de votre projet santé."
          subtitle="Demande de démonstration, partenariat institutionnel, intégration : notre équipe vous répond rapidement."
        />

        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <motion.form
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            onSubmit={onSubmit}
            noValidate
            className="surface-card space-y-4 p-6 md:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Prénom" name="prenom" error={errors.prenom} />
              <Field label="Nom" name="nom" error={errors.nom} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Email" name="email" type="email" error={errors.email} />
              <Field label="Téléphone" name="telephone" type="tel" error={errors.telephone} />
            </div>
            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" name="message" rows={5} placeholder="Décrivez votre besoin…" className="mt-1.5" />
              {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
            </div>
            <Button type="submit" disabled={submitting} size="lg" className="w-full rounded-full">
              <Send className="mr-2 h-4 w-4" />
              {submitting ? "Envoi…" : "Envoyer le message"}
            </Button>
            <a
              href={WHATSAPP_CONSEILLER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-6 py-3 text-sm font-semibold text-emerald-700 transition-all hover:border-emerald-500 hover:bg-emerald-500/20 dark:text-emerald-300"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Ou ouvrir WhatsApp
            </a>
          </motion.form>

          <div className="space-y-4">
            <div className="surface-card overflow-hidden">
              <iframe
                title="Localisation WOMMAT — Thiès"
                src="https://www.google.com/maps?q=Thi%C3%A8s%2C%20S%C3%A9n%C3%A9gal&output=embed"
                width="100%"
                height="240"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="border-0"
              />
            </div>

            <div className="surface-card p-6">
              <h3 className="text-base font-semibold text-foreground">Coordonnées</h3>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 text-brand" /> SOFRACO, villa n°123, Thiès, Sénégal</li>
                <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-brand" /> wommatsn@gmail.com</li>
                <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-brand" /> +221 77 535 14 93</li>
                <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-brand" /> +221 76 329 20 00</li>
              </ul>
              <p className="mt-4 rounded-xl bg-brand/5 p-3 text-xs text-foreground">
                Vous pouvez aussi contacter le support WOMMAT directement depuis l'application en envoyant votre message à{" "}
                <span className="font-semibold text-brand">wommatsupport</span>.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <SocialBtn
                  Icon={WhatsAppIcon}
                  label="WhatsApp"
                  href={WHATSAPP_CONSEILLER_URL}
                />
                <SocialBtn Icon={Facebook} label="Facebook" />
                <SocialBtn Icon={Linkedin} label="LinkedIn" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  error,
}: {
  label: string;
  name: string;
  type?: string;
  error?: string;
}) {
  return (
    <div>
      <Label htmlFor={name}>{label}</Label>
      <Input id={name} name={name} type={type} className="mt-1.5" />
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}

function SocialBtn({
  Icon,
  label,
  href = "#",
}: {
  Icon: React.ElementType;
  label: string;
  href?: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:border-brand hover:text-brand"
    >
      <Icon className="h-3.5 w-3.5" /> {label}
    </a>
  );
}
