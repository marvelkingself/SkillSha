/**
 * WhatsApp click-to-chat helpers for site-wide CTA buttons (frontend only).
 * Each intent produces its own pre-filled message so the inquiry type is identifiable.
 */
export const WHATSAPP_NUMBER = "918090725049";

export const WHATSAPP_MESSAGES = {
  bookDemo: "Hi, I want to book a demo.",
  apply: "Hi, I want to apply now.",
  contact: "Hi, I want to contact you regarding your courses.",
  enroll: "Hi, I want to enroll in your course.",
  getStarted: "Hi, I want to get started.",
} as const;

export type WhatsAppIntent = keyof typeof WHATSAPP_MESSAGES;

export function whatsappUrl(intent: WhatsAppIntent): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGES[intent])}`;
}

export function openWhatsApp(intent: WhatsAppIntent): void {
  if (typeof window === "undefined") return;
  window.open(whatsappUrl(intent), "_blank", "noopener,noreferrer");
}
