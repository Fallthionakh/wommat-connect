export const WHATSAPP_CONTACTS = {
  conseiller: {
    label: "+221 77 535 14 93",
    digits: "221775351493",
  },
  support: {
    label: "+221 76 329 20 00",
    digits: "221763292000",
  },
} as const;

/** Builds a wa.me link: opens the WhatsApp app if installed, otherwise WhatsApp Web. */
export function whatsappUrl(digits: string, message?: string): string {
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const WHATSAPP_CONSEILLER_URL = whatsappUrl(
  WHATSAPP_CONTACTS.conseiller.digits,
  "Bonjour WOMMAT, je souhaite parler à un conseiller.",
);

export const WHATSAPP_SUPPORT_URL = whatsappUrl(
  WHATSAPP_CONTACTS.support.digits,
  "Bonjour WOMMAT support,",
);
