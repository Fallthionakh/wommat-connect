import { useState } from "react";
import { z } from "zod";
import { motion } from "motion/react";
import { Facebook, Linkedin, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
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
    <section id="contact" className="bg-surface py-20 md:py-28">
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
          </motion.form>

          <div className="space-y-4">
            <div className="surface-card overflow-hidden">
              <iframe
                title="Localisation WOMMAT"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d122951.43!2d-17.5288!3d14.7167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xec172f5b3c5bb4d%3A0x14e3a4f6e1c4dd4b!2sDakar%2C%20S%C3%A9n%C3%A9gal!5e0!3m2!1sfr!2sfr!4v1700000000000"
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
                <li className="flex items-center gap-3"><MapPin className="h-4 w-4 text-brand" /> Dakar, Sénégal</li>
                <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-brand" /> contact@wommat.sn</li>
                <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-brand" /> +221 33 000 00 00</li>
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                <SocialBtn Icon={MessageCircle} label="WhatsApp" />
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

function SocialBtn({ Icon, label }: { Icon: React.ElementType; label: string }) {
  return (
    <a
      href="#"
      className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:border-brand hover:text-brand"
    >
      <Icon className="h-3.5 w-3.5" /> {label}
    </a>
  );
}
